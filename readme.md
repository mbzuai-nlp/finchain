<div align="center">

<img src="assets/logo.png" width="132" alt="FinChain logo">

# FinChain

**A Symbolic Benchmark for Verifiable Chain-of-Thought Financial Reasoning**

[**ACL 2026 Main · Oral**](https://aclanthology.org/2026.acl-long.662/) · Long Paper

[Paper (PDF)](https://aclanthology.org/2026.acl-long.662.pdf) · [Video](https://aclanthology.org/2026.acl-long.662.mp4) · [Project page](https://mbzuai-nlp.github.io/finchain/) · [Leaderboard](https://mbzuai-nlp.github.io/finchain/leaderboard.html) · [Citation](#citation)

</div>

FinChain evaluates a language model’s answer to a financial problem and the calculations it shows along the way. The [Python templates](data/templates/) generate a question and a worked solution from the same inputs. [ChainEval](#evaluate-model-responses) aligns each model response with the reference steps and scores the agreement between them.

## What can a final answer hide?

In [Table 2 of the paper](https://aclanthology.org/2026.acl-long.662.pdf#page=6), Fin-o1 and Fin-R1 were just **0.03 percentage points** apart on final-answer correctness. Their ChainEval scores differed by **16.64 points** when we also considered intermediate calculations.

| Model | Final-answer correctness | ChainEval (out of 100) |
| :--- | ---: | ---: |
| Fin-o1 (8B) | 52.79% | 41.50 |
| Fin-R1 (7B) | 52.76% | 58.14 |

We evaluated 25 models on all 2,900 problems (Table 2) and a 26th model, Grok-4 Heavy, on a random sample of 200 problems (Appendix E.1).

## Generate a problem

The compound interest example uses only the Python standard library. From a terminal, clone the repository and run the following commands.

```bash
git clone https://github.com/mbzuai-nlp/finchain.git
cd finchain
python3 - <<'PY'
import random
from data.templates.investment_analysis.ci import template_ci_simple_calculation

random.seed(42)
question, solution = template_ci_simple_calculation()
print(question, solution, sep="\n\n")
PY
```

For this seed, the [template](data/templates/investment_analysis/ci.py) asks for the interest on $4,037 at 4.20% compounded annually for two years. The reference distinguishes two quantities that are easy to confuse.

| Step | Calculation | Result |
| :--- | :--- | ---: |
| 1. Balance after two years | 4,037 × 1.042² | $4,383.23 |
| 2. Interest earned | 4,383.23 − 4,037 | $346.23 |

<details>
<summary>View the compound interest template</summary>

<img src="assets/example1.png" width="486" alt="Compound interest template showing the sampled variables, question, balance and interest calculations">

</details>

## Benchmark structure

The benchmark spans **58 topics in 12 financial domains**. Each topic has five templates (two basic, two intermediate and one advanced). We sampled ten instances per template for the paper, giving **290 templates and 2,900 problems**. The repository provides generators. A fresh sample can differ from the paper’s test set.

<details>
<summary>Explore the 12 domains and 58 topics</summary>

![Financial reasoning taxonomy by domain and topic](assets/taxonomy.png)

</details>

To generate five [budgeting](data/templates/personal_finance/budgeting.py) problems, one per template, run this from the repository root.

```bash
mkdir -p examples
python3 data/templates/personal_finance/budgeting.py \
  --num_instances 1 --output_file examples/budgeting.jsonl
```

Each JSON line contains `seed`, `id`, `level`, `question` and `solution`. The ID identifies the template within a topic. The seed identifies the sampled inputs. The solution is a string with the worked steps. Command-line options vary by module. You can also explore the [Hugging Face Space](https://huggingface.co/spaces/Usmansafder/finchain-space) when it is running.

## Evaluate model responses

Run your model on the questions separately. The [evaluator](chaineval/evaluate_predictions.py) reads text responses from a JSONL file. It loads MiniLM (`sentence-transformers/all-MiniLM-L6-v2`) and Longformer (`allenai/longformer-base-4096`) at startup, so the first run needs access to Hugging Face or a populated model cache.

### Install the evaluation dependencies

We tested the example below on CPU with Python 3.12, PyTorch 2.8.0, Transformers 4.57.1, Sentence Transformers 5.1.2 and BERTScore 0.3.13.

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install torch==2.8.0 transformers==4.57.1 sentence-transformers==5.1.2 \
  bert-score==0.3.13 rouge-score numpy scikit-learn tqdm
```

### Prepare predictions

Use one file per model and one JSON object per line. Put the reference in `solution` and the response in `model_generation`. Use strings with numbered steps and explicit numeric results. Keep the template metadata and add `topic`, `subtopic` and `model`. The [aggregation script](chaineval/aggregate.py) needs a non-null `id`, the topic and subtopic, and a string `level`.

For a quick check, create a `predictions/` directory and save this sample as `predictions/example.jsonl`. It pairs a shortened reference with an illustrative response to the compound interest problem.

```json
{"id":"1","seed":42,"level":"Basic","topic":"investment_analysis","subtopic":"ci","model":"example","solution":"Step 1: Balance = 4037 * 1.042^2 = 4383.23\nStep 2: Interest = 4383.23 - 4037 = 346.23","model_generation":"Step 1: Balance = 4383.23\nStep 2: Interest = 346.23"}
```

### Score and summarize

From the repository root, use separate input and output directories. The evaluator writes results under the input filename and overwrites any existing file at the output path.

```bash
python3 chaineval/evaluate_predictions.py --input predictions/example.jsonl --output evals/
(cd chaineval && python3 aggregate.py)
```

You can also pass a directory to `--input` to score its top-level `.jsonl` files. The aggregation script resolves `../evals/` from the working directory, which is why the second command runs inside `chaineval/`.

| Output | Contents |
| :--- | :--- |
| `evals/example.jsonl` | Per-response final answer match, step precision and recall, dynamic time warping (DTW) scores, ROUGE and BERTScore |
| `evals/mean_sdv_results.txt` | Summary rows for final answer match, step recall, precision and F1, ROUGE and BERTScore |
| `evals/{topic,subtopic,level}_wise_results.pkl` | Breakdowns of the summary metrics by domain, topic and difficulty |

### Interpret the scores

[Equation 8](https://aclanthology.org/2026.acl-long.662.pdf#page=5) gives 90% weight to gated step alignment and 10% to final-answer correctness. The evaluator writes the components separately. To combine them for the example on a 0–100 scale, run the following from the repository root.

```bash
python3 - <<'PY'
import json

with open("evals/example.jsonl", encoding="utf-8") as f:
    row = json.loads(next(f))
score = 100 * (0.9 * row["dtw_norm_score_gate"] + 0.1 * row["final_answer_match"])
print(f"Final answer match = {row['final_answer_match']}, combined score = {score:.2f}")
PY
```

For this illustrative pair, the final answer matches and the combined score is approximately **85.81**. The response gives the right numbers but omits part of the calculation.

**Comparing with the paper.** The summary files omit the DTW fields and the combined score. The paper uses a 5% tolerance for intermediate numerical results. The released script sets `VALUE_REL_TOL` to 15% for intermediate steps and `FINAL_REL_TOL` to 5% for the final answer. Its numeric parser can also drop minus signs. Check the settings and inspect examples with negative values before comparing your scores with Table 2.

## Citation

FinChain was published as a long paper in the ACL 2026 main conference and selected for an oral presentation.

[ACL Anthology](https://aclanthology.org/2026.acl-long.662/) · [DOI](https://doi.org/10.18653/v1/2026.acl-long.662) · [BibTeX](https://aclanthology.org/2026.acl-long.662.bib) · [Preprint](https://arxiv.org/abs/2506.02515)

```bibtex
@inproceedings{xie-etal-2026-finchain,
    title = "{F}in{C}hain: A Symbolic Benchmark for Verifiable Chain-of-Thought Financial Reasoning",
    author = "Xie, Zhuohan  and
      Orel, Daniil  and
      Thareja, Rushil  and
      Sahnan, Dhruv  and
      Madmoun, Hachem  and
      Zhang, Fan  and
      Banerjee, Debopriyo  and
      Georgiev, Georgi Nenkov  and
      Peng, Xueqing  and
      Qian, Lingfei  and
      Huang, Jimin  and
      Su, Jinyan  and
      Singh, Aaryamonvikram  and
      Xing, Rui  and
      Elbadry, Rania  and
      Xu, Chen  and
      Li, Haonan  and
      Koto, Fajri  and
      Koychev, Ivan  and
      Chakraborty, Tanmoy  and
      Wang, Yuxia  and
      Lahlou, Salem  and
      Stoyanov, Veselin  and
      Ananiadou, Sophia  and
      Nakov, Preslav",
    editor = "Liakata, Maria  and
      Moreira, Viviane P.  and
      Zhang, Jiajun  and
      Jurgens, David",
    booktitle = "Proceedings of the 64th Annual Meeting of the {A}ssociation for {C}omputational {L}inguistics (Volume 1: Long Papers)",
    month = jul,
    year = "2026",
    address = "San Diego, California, United States",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.acl-long.662/",
    doi = "10.18653/v1/2026.acl-long.662",
    pages = "14529--14553",
    ISBN = "979-8-89176-390-6"
}
```

## Authors

Zhuohan Xie, Daniil Orel, Rushil Thareja, Dhruv Sahnan, Hachem Madmoun,
Fan Zhang, Debopriyo Banerjee, Georgi Nenkov Georgiev, Xueqing Peng, Lingfei Qian,
Jimin Huang, Jinyan Su, Aaryamonvikram Singh, Rui Xing, Rania Elbadry,
Chen Xu, Haonan Li, Fajri Koto, Ivan Koychev, Tanmoy Chakraborty,
Yuxia Wang, Salem Lahlou, Veselin Stoyanov, Sophia Ananiadou, Preslav Nakov

Affiliations at publication include MBZUAI, Syllogia, The University of Tokyo, Sofia University "St. Kliment Ohridski", The Fin AI, Cornell University, The University of Melbourne, IIT Delhi, INSAIT and The University of Manchester.

Questions and contributions are welcome through [GitHub Issues](https://github.com/mbzuai-nlp/finchain/issues). For research inquiries, contact [Zhuohan Xie](mailto:zhuohan.xie@mbzuai.ac.ae).

## License

Copyright © FINCHAIN contributors.

The original source code in this repository, including ChainEval and the executable templates, is licensed under the [Apache License 2.0](LICENSE). Commercial use is permitted under the terms of this license.

Third-party code, assets, and dependencies retain their original licenses and notices.

---

> FinChain uses synthetic problems for research. Its examples do not constitute financial or regulatory advice.
