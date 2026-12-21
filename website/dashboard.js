document.addEventListener('DOMContentLoaded', () => {
    const filters = document.querySelector('.category-filters');
    const search = document.getElementById('search-input');
    const metricOptions = document.getElementById('y-axis-select').options;

    function showDetails(model) {
        const dialog = document.getElementById('model-details');
        dialog.querySelector('h2').textContent = model.model_name;
        dialog.querySelector('#model-info').textContent = model.category + ' · ' + model.size_display;
        dialog.querySelector('ul').innerHTML = Array.from(metricOptions, option => {
            const mean = model.scores[option.value];
            const std = model.scores[option.value + '_std'];
            return `<li><strong>${option.text}</strong> ${mean.toFixed(2)} ± ${std.toFixed(2)}</li>`;
        }).join('');
        dialog.showModal();
    }

    // Keep each table's published sample separate. Rank is fixed by ChainEval.
    function sortableTable(bodyId, models) {
        const body = document.getElementById(bodyId);
        const buttons = [...body.closest('table').querySelectorAll('[data-sort]')];
        const ranked = [...models].sort((a, b) => b.scores.chain_eval - a.scores.chain_eval);
        let visible = models;
        let key = 'chain_eval';
        let descending = true;

        function compare(a, b) {
            // Undisclosed sizes always appear after known sizes.
            if (key === 'size_b' && (a.size_b == null || b.size_b == null)) {
                return Number(a.size_b == null) - Number(b.size_b == null);
            }
            const order = key === 'model_name'
                ? a.model_name.localeCompare(b.model_name, 'en', { numeric: true })
                : key === 'size_b' ? a.size_b - b.size_b : a.scores[key] - b.scores[key];
            return descending ? -order : order;
        }

        function render(rows = visible) {
            visible = rows;
            buttons.forEach(button => {
                const th = button.parentElement;
                if (button.dataset.sort === key) {
                    th.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
                } else {
                    th.removeAttribute('aria-sort');
                }
            });
            body.replaceChildren();
            if (!rows.length) {
                const empty = body.insertRow().insertCell();
                empty.colSpan = buttons.length + 1;
                empty.textContent = 'No models match the current filters.';
            }
            [...rows].sort(compare).forEach(model => {
                const row = body.insertRow();
                const rank = ranked.indexOf(model) + 1;
                row.insertCell().textContent = ['🥇', '🥈', '🥉'][rank - 1] || rank;
                buttons.forEach(button => {
                    const field = button.dataset.sort;
                    const cell = row.insertCell();
                    if (field === 'model_name' && model.category) {
                        const link = document.createElement('button');
                        link.className = 'model-name';
                        link.textContent = model.model_name;
                        link.addEventListener('click', () => showDetails(model));
                        cell.appendChild(link);
                    } else if (field === 'model_name') {
                        cell.textContent = model.model_name;
                    } else if (field === 'size_b') {
                        cell.textContent = model.size_display;
                    } else {
                        cell.textContent = model.scores[field].toFixed(2);
                        const std = model.scores[field + '_std'];
                        if (std != null) cell.title = 'Standard deviation ' + std.toFixed(2);
                    }
                });
            });
        }

        buttons.forEach(button => button.addEventListener('click', () => {
            const next = button.dataset.sort;
            descending = next === key ? !descending : next !== 'model_name';
            key = next;
            render();
        }));
        return render;
    }

    const renderFull = sortableTable('leaderboard-body', finchainData);
    const renderSubset = sortableTable('random-samples-body', randomSamplePerformanceData);
    const normalize = text => text.toLowerCase().replace(/[-\s]/g, '');

    function update() {
        const category = filters.querySelector('.active').dataset.category;
        const query = normalize(search.value);
        const visible = finchainData.filter(model =>
            (category === 'all' || category === model.category) &&
            normalize(model.model_name).includes(query)
        );
        renderFull(visible);
        ChartController.update(visible);
    }

    filters.addEventListener('click', event => {
        if (!event.target.matches('button')) return;
        filters.querySelectorAll('button').forEach(button => {
            button.classList.toggle('active', button === event.target);
            button.setAttribute('aria-pressed', String(button === event.target));
        });
        update();
    });
    search.addEventListener('input', update);
    document.querySelector('.chart-controls').addEventListener('change', update);
    renderSubset();
    update();
});
