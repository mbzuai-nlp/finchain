// Compare all models, including those with no disclosed parameter count.
const ChartController = {
    colors: {
        'Frontier Proprietary': '#5185b8',
        'Finance Specific': '#36a269',
        'Math Enhanced': '#e4aa2a',
        'General Purpose Open': '#d95b66'
    },

    update(models) {
        const chart = document.getElementById('leaderboard-chart');
        const metric = document.getElementById('y-axis-select').value;
        const score = model => model.scores[metric];
        const descending = (a, b) => score(b) - score(a);
        // Reference scores always come from the complete Table 2.
        const references = {
            gpt5: finchainData.find(model => model.model_name === 'GPT-5'),
            best_open: finchainData.filter(model => model.size_b != null).sort(descending)[0]
        };
        const lines = [];
        document.querySelectorAll('[data-benchmark]').forEach(toggle => {
            const model = references[toggle.dataset.benchmark];
            const label = toggle.parentElement;
            const prefix = toggle.dataset.benchmark === 'best_open' ? 'Best 7B or 8B model · ' : '';
            label.querySelector('span').textContent = prefix + model.model_name + ' (' + score(model).toFixed(2) + '%)';
            if (toggle.checked) {
                lines.push(`<span class="reference" style="left:${score(model)}%;border-color:${label.style.borderColor}"></span>`);
            }
        });

        const categories = new Set(models.map(model => model.category));
        document.querySelector('.chart-legend').innerHTML = Object.keys(this.colors)
            .filter(category => categories.has(category))
            .map(category => `<span style="--category-color:${this.colors[category]}">${category}</span>`)
            .join('');

        if (!models.length) {
            chart.textContent = 'No models match the current filters.';
            return;
        }
        chart.innerHTML = '<div class="chart-scale"><span><b>0%</b><b>50%</b><b>100%</b></span></div>';
        [...models].sort(descending).forEach(model => {
            const row = document.createElement('div');
            row.className = 'chart-row';
            row.title = model.category + ' · ' + model.size_display;
            row.innerHTML = `
                <span>${model.model_name}</span>
                <div class="bar-track" aria-hidden="true">
                    <div class="bar" style="width:${score(model)}%;background:${this.colors[model.category]}"></div>
                    ${lines.join('')}
                </div>
                <strong>${score(model).toFixed(2)}</strong>`;
            chart.appendChild(row);
        });
    }
};
