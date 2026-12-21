// Published scores and standard deviations in percent, ACL 2026, Table 2.
// https://aclanthology.org/2026.acl-long.662.pdf#page=6
const finchainData = [
  {
    "model_name": "GPT-5",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 66.57,
      "chain_eval_std": 10.64,
      "fac": 82.03,
      "fac_std": 32.40,
      "rouge_r2": 28.84,
      "rouge_r2_std": 12.30,
      "rouge_rl": 42.77,
      "rouge_rl_std": 12.91,
      "bertscore": 88.77,
      "bertscore_std": 2.39
    }
  },
  {
    "model_name": "GPT-4.1",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.34,
      "chain_eval_std": 9.36,
      "fac": 84.66,
      "fac_std": 29.26,
      "rouge_r2": 19.38,
      "rouge_r2_std": 8.91,
      "rouge_rl": 30.12,
      "rouge_rl_std": 10.57,
      "bertscore": 86.04,
      "bertscore_std": 2.09
    }
  },
  {
    "model_name": "GPT-5-mini",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 67.17,
      "chain_eval_std": 11.06,
      "fac": 80.28,
      "fac_std": 32.34,
      "rouge_r2": 26.48,
      "rouge_r2_std": 11.99,
      "rouge_rl": 39.74,
      "rouge_rl_std": 12.83,
      "bertscore": 88.18,
      "bertscore_std": 2.35
    }
  },
  {
    "model_name": "GPT-4.1-mini",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.06,
      "chain_eval_std": 8.88,
      "fac": 84.59,
      "fac_std": 30.23,
      "rouge_r2": 18.67,
      "rouge_r2_std": 8.86,
      "rouge_rl": 29.05,
      "rouge_rl_std": 10.51,
      "bertscore": 86.05,
      "bertscore_std": 2.09
    }
  },
  {
    "model_name": "Claude Sonnet 4.5",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 66.33,
      "chain_eval_std": 9.44,
      "fac": 83.34,
      "fac_std": 31.79,
      "rouge_r2": 19.69,
      "rouge_r2_std": 7.77,
      "rouge_rl": 29.37,
      "rouge_rl_std": 8.81,
      "bertscore": 86.07,
      "bertscore_std": 2.00
    }
  },
  {
    "model_name": "Claude Sonnet 4",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 66.20,
      "chain_eval_std": 9.66,
      "fac": 82.62,
      "fac_std": 31.96,
      "rouge_r2": 19.87,
      "rouge_r2_std": 7.82,
      "rouge_rl": 29.50,
      "rouge_rl_std": 8.59,
      "bertscore": 86.38,
      "bertscore_std": 1.83
    }
  },
  {
    "model_name": "Claude Sonnet 3.7",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.51,
      "chain_eval_std": 9.30,
      "fac": 83.14,
      "fac_std": 31.00,
      "rouge_r2": 19.49,
      "rouge_r2_std": 7.77,
      "rouge_rl": 29.36,
      "rouge_rl_std": 8.56,
      "bertscore": 86.38,
      "bertscore_std": 1.82
    }
  },
  {
    "model_name": "Gemini-2.5 Pro",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 66.04,
      "chain_eval_std": 9.71,
      "fac": 84.34,
      "fac_std": 30.99,
      "rouge_r2": 17.61,
      "rouge_r2_std": 7.07,
      "rouge_rl": 27.36,
      "rouge_rl_std": 8.28,
      "bertscore": 85.94,
      "bertscore_std": 1.88
    }
  },
  {
    "model_name": "Gemini-2.5 Flash",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.96,
      "chain_eval_std": 10.10,
      "fac": 83.90,
      "fac_std": 30.61,
      "rouge_r2": 18.98,
      "rouge_r2_std": 8.05,
      "rouge_rl": 29.22,
      "rouge_rl_std": 9.32,
      "bertscore": 86.34,
      "bertscore_std": 2.02
    }
  },
  {
    "model_name": "DeepSeek-v3.2",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.23,
      "chain_eval_std": 9.63,
      "fac": 84.17,
      "fac_std": 31.23,
      "rouge_r2": 21.73,
      "rouge_r2_std": 10.32,
      "rouge_rl": 32.85,
      "rouge_rl_std": 11.31,
      "bertscore": 86.66,
      "bertscore_std": 2.15
    }
  },
  {
    "model_name": "DeepSeek-v3.1",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 65.29,
      "chain_eval_std": 9.62,
      "fac": 84.34,
      "fac_std": 31.02,
      "rouge_r2": 21.72,
      "rouge_r2_std": 10.29,
      "rouge_rl": 32.87,
      "rouge_rl_std": 11.24,
      "bertscore": 86.68,
      "bertscore_std": 2.14
    }
  },
  {
    "model_name": "DeepSeek-R1",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 51.22,
      "chain_eval_std": 11.04,
      "fac": 28.97,
      "fac_std": 30.29,
      "rouge_r2": 8.67,
      "rouge_r2_std": 7.21,
      "rouge_rl": 12.93,
      "rouge_rl_std": 9.72,
      "bertscore": 84.39,
      "bertscore_std": 1.79
    }
  },
  {
    "model_name": "Grok-4 Fast",
    "category": "Frontier Proprietary",
    "size_b": null,
    "size_display": "N/A",
    "scores": {
      "chain_eval": 60.69,
      "chain_eval_std": 16.26,
      "fac": 66.54,
      "fac_std": 42.54,
      "rouge_r2": 21.33,
      "rouge_r2_std": 11.09,
      "rouge_rl": 32.25,
      "rouge_rl_std": 13.30,
      "bertscore": 86.83,
      "bertscore_std": 3.06
    }
  },
  {
    "model_name": "Fin-o1",
    "category": "Finance Specific",
    "size_b": 8,
    "size_display": "8B",
    "scores": {
      "chain_eval": 41.50,
      "chain_eval_std": 12.49,
      "fac": 52.79,
      "fac_std": 27.89,
      "rouge_r2": 3.47,
      "rouge_r2_std": 1.55,
      "rouge_rl": 6.35,
      "rouge_rl_std": 2.32,
      "bertscore": 83.55,
      "bertscore_std": 1.50
    }
  },
  {
    "model_name": "Fin-R1",
    "category": "Finance Specific",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 58.14,
      "chain_eval_std": 7.32,
      "fac": 52.76,
      "fac_std": 28.04,
      "rouge_r2": 5.70,
      "rouge_r2_std": 2.44,
      "rouge_rl": 9.22,
      "rouge_rl_std": 3.33,
      "bertscore": 84.30,
      "bertscore_std": 1.34
    }
  },
  {
    "model_name": "DianJin-R1",
    "category": "Finance Specific",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 51.95,
      "chain_eval_std": 8.98,
      "fac": 37.69,
      "fac_std": 23.73,
      "rouge_r2": 6.28,
      "rouge_r2_std": 2.95,
      "rouge_rl": 10.79,
      "rouge_rl_std": 4.19,
      "bertscore": 83.12,
      "bertscore_std": 1.32
    }
  },
  {
    "model_name": "Finance-LLaMA",
    "category": "Finance Specific",
    "size_b": 8,
    "size_display": "8B",
    "scores": {
      "chain_eval": 41.35,
      "chain_eval_std": 10.49,
      "fac": 25.21,
      "fac_std": 25.64,
      "rouge_r2": 9.39,
      "rouge_r2_std": 4.69,
      "rouge_rl": 16.19,
      "rouge_rl_std": 5.84,
      "bertscore": 83.48,
      "bertscore_std": 2.09
    }
  },
  {
    "model_name": "Finance-Qwen",
    "category": "Finance Specific",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 34.57,
      "chain_eval_std": 11.01,
      "fac": 31.62,
      "fac_std": 25.62,
      "rouge_r2": 9.50,
      "rouge_r2_std": 4.26,
      "rouge_rl": 16.46,
      "rouge_rl_std": 5.44,
      "bertscore": 83.35,
      "bertscore_std": 1.70
    }
  },
  {
    "model_name": "WizardMath",
    "category": "Math Enhanced",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 24.33,
      "chain_eval_std": 15.00,
      "fac": 41.28,
      "fac_std": 35.69,
      "rouge_r2": 11.66,
      "rouge_r2_std": 6.57,
      "rouge_rl": 20.72,
      "rouge_rl_std": 7.83,
      "bertscore": 84.78,
      "bertscore_std": 2.36
    }
  },
  {
    "model_name": "MetaMath",
    "category": "Math Enhanced",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 7.93,
      "chain_eval_std": 9.43,
      "fac": 23.97,
      "fac_std": 28.76,
      "rouge_r2": 11.45,
      "rouge_r2_std": 7.36,
      "rouge_rl": 21.08,
      "rouge_rl_std": 9.24,
      "bertscore": 84.86,
      "bertscore_std": 2.99
    }
  },
  {
    "model_name": "Mathstral",
    "category": "Math Enhanced",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 59.87,
      "chain_eval_std": 10.02,
      "fac": 54.03,
      "fac_std": 36.61,
      "rouge_r2": 16.79,
      "rouge_r2_std": 7.82,
      "rouge_rl": 26.97,
      "rouge_rl_std": 9.34,
      "bertscore": 86.13,
      "bertscore_std": 2.18
    }
  },
  {
    "model_name": "Qwen-2.5-Math",
    "category": "Math Enhanced",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 55.35,
      "chain_eval_std": 14.98,
      "fac": 62.62,
      "fac_std": 34.56,
      "rouge_r2": 11.74,
      "rouge_r2_std": 5.87,
      "rouge_rl": 20.56,
      "rouge_rl_std": 7.61,
      "bertscore": 83.45,
      "bertscore_std": 1.85
    }
  },
  {
    "model_name": "LLaMA-3.1 Instruct",
    "category": "General Purpose Open",
    "size_b": 8,
    "size_display": "8B",
    "scores": {
      "chain_eval": 53.99,
      "chain_eval_std": 6.02,
      "fac": 32.72,
      "fac_std": 27.46,
      "rouge_r2": 4.61,
      "rouge_r2_std": 2.28,
      "rouge_rl": 8.09,
      "rouge_rl_std": 3.02,
      "bertscore": 83.35,
      "bertscore_std": 1.36
    }
  },
  {
    "model_name": "Qwen-2.5 Instruct",
    "category": "General Purpose Open",
    "size_b": 7,
    "size_display": "7B",
    "scores": {
      "chain_eval": 60.35,
      "chain_eval_std": 7.47,
      "fac": 65.41,
      "fac_std": 32.53,
      "rouge_r2": 9.20,
      "rouge_r2_std": 4.51,
      "rouge_rl": 15.26,
      "rouge_rl_std": 5.85,
      "bertscore": 84.22,
      "bertscore_std": 1.78
    }
  },
  {
    "model_name": "Qwen-3",
    "category": "General Purpose Open",
    "size_b": 8,
    "size_display": "8B",
    "scores": {
      "chain_eval": 43.32,
      "chain_eval_std": 11.81,
      "fac": 32.28,
      "fac_std": 28.58,
      "rouge_r2": 4.05,
      "rouge_r2_std": 1.69,
      "rouge_rl": 6.61,
      "rouge_rl_std": 2.14,
      "bertscore": 83.58,
      "bertscore_std": 1.24
    }
  }
];

// Table 9 reports a separate random subset of 200 problems.
// https://aclanthology.org/2026.acl-long.662.pdf#page=23
const randomSamplePerformanceData = [
  {
    "model_name": "Grok 4 Heavy",
    "scores": {
      "chain_eval": 65.64,
      "fac": 81.00,
      "rouge_r2": 23.87
    }
  },
  {
    "model_name": "GPT-5",
    "scores": {
      "chain_eval": 68.42,
      "fac": 69.50,
      "rouge_r2": 28.37
    }
  },
  {
    "model_name": "Gemini 2.5 Pro",
    "scores": {
      "chain_eval": 67.92,
      "fac": 73.00,
      "rouge_r2": 18.85
    }
  },
  {
    "model_name": "Fin-R1",
    "scores": {
      "chain_eval": 56.44,
      "fac": 34.00,
      "rouge_r2": 5.43
    }
  },
  {
    "model_name": "Mathstral",
    "scores": {
      "chain_eval": 64.02,
      "fac": 51.00,
      "rouge_r2": 18.99
    }
  }
];
