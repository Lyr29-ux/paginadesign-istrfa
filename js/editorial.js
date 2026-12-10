/* Directorios: búsqueda, categorías y paginación sobre los registros existentes. */
document.addEventListener('DOMContentLoaded', function () {
    const directory = document.querySelector('[data-directory]');
    const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (directory) {
        const grid = directory.querySelector('.directory-results');
        const cards = Array.from(grid.querySelectorAll('[data-person-card]'));
        const search = document.getElementById('rfa-search');
        const sort = document.getElementById('rfa-sort');
        const pager = document.getElementById('rfa-pagination');
        const count = document.getElementById('rfa-result');
        const size = Number(directory.dataset.directory);
        let page = 1;
        let area = '';
        function render() {
            const query = normalize(search.value.trim());
            const results = cards.filter(card => (!area || card.dataset.area === area) && normalize(card.textContent).includes(query));
            if (sort.value !== 'original') {
                results.sort((a,b) => a.querySelector('h3').textContent.trim().localeCompare(b.querySelector('h3').textContent.trim(),'es') * (sort.value === 'za' ? -1 : 1));
            }
            const pages = Math.max(1, Math.ceil(results.length / size));
            page = Math.min(page, pages);
            const start = (page - 1) * size;
            cards.forEach(card => { card.hidden = true; });
            results.slice(start, start + size).forEach(card => { grid.append(card); card.hidden = false; });
            count.textContent = results.length ? `Mostrando ${start+1}–${Math.min(start+size,results.length)} de ${results.length} ${directory.dataset.label}` : 'No se encontraron resultados.';
            pager.replaceChildren();
            function addButton(label, value, disabled, current) {
                const button = document.createElement('button');
                button.type = 'button'; button.textContent = label; button.disabled = disabled;
                if (current) button.setAttribute('aria-current','page');
                button.addEventListener('click', () => { page = value; render(); });
                pager.append(button);
            }
            addButton('‹',page-1,page===1,false);
            for(let n=1;n<=pages;n++) addButton(String(n),n,false,n===page);
            addButton('›',page+1,page===pages,false);
        }
        search.addEventListener('input', () => { page=1; render(); });
        sort.addEventListener('change', () => { page=1; render(); });
        directory.querySelectorAll('[data-area-filter]').forEach(button => button.addEventListener('click', () => {
            area=button.dataset.areaFilter; page=1;
            directory.querySelectorAll('[data-area-filter]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
            render();
        }));
        render();
    }
    const awardFilter=document.getElementById('award-filter');
    if (awardFilter) {
        const search=document.getElementById('reconocimientos-search');
        const items=Array.from(document.querySelectorAll('.timeline-item[data-year]'));
        function filterAwards() {
            let n=0;
            items.forEach(item => { item.hidden=!( (!awardFilter.value || item.dataset.year===awardFilter.value) && normalize(item.textContent).includes(normalize(search.value))); if(!item.hidden)n++; });
            document.getElementById('reconocimientos-count').textContent=n+' reconocimientos visibles';
        }
        awardFilter.addEventListener('change',filterAwards);
        search.addEventListener('input',filterAwards);
    }
});
