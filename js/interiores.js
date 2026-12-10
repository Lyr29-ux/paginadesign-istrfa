/* Buscador del tarifario: filtra las filas sin modificar los importes. */
document.addEventListener('DOMContentLoaded', function () {
    const search = document.querySelector('#fee-search');
    const table = document.querySelector('#fee-table');
    const count = document.querySelector('#fee-count');

    if (!search || !table || !count) {
        return;
    }

    const rows = Array.from(table.querySelectorAll('tbody tr'));

    function normalize(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function filterFees() {
        const query = normalize(search.value.trim());
        let visible = 0;

        rows.forEach(function (row) {
            const match = normalize(row.textContent).includes(query);
            row.hidden = !match;
            if (match) {
                visible++;
            }
        });

        count.textContent = visible ? visible + ' servicios encontrados' : 'No se encontraron servicios.';
    }

    search.addEventListener('input', filterFees);
    filterFees();
});


/* Filtros sencillos para directorios y listados de páginas interiores. */
document.addEventListener('DOMContentLoaded', function () {
    const filters = document.querySelectorAll('[data-directory-filter]');

    function normalize(text) {
        return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    }

    filters.forEach(function (input) {
        const targetId = input.getAttribute('data-target');
        const countId = input.getAttribute('data-count');
        const target = targetId ? document.getElementById(targetId) : null;
        const count = countId ? document.getElementById(countId) : null;

        if (!target) {
            return;
        }

        const items = Array.from(target.querySelectorAll('[data-person-card], .timeline-item'));

        function runFilter() {
            const query = normalize(input.value.trim());
            let visible = 0;
            items.forEach(function (item) {
                const program = document.getElementById('program-filter');
                const group = item.closest('[data-program]');
                const matchesProgram = !program || !program.value || (group && group.dataset.program === program.value);
                const match = matchesProgram && (!query || normalize(item.textContent).includes(query));
                item.hidden = !match;
                if (match) {
                    visible += 1;
                }
            });
            target.querySelectorAll('.profile-group').forEach(function (group) {
                group.hidden = !group.querySelector('[data-person-card]:not([hidden])');
            });
            if (count) {
                count.textContent = visible + ' elementos visibles';
            }
        }

        input.addEventListener('input', runFilter);
        const program = document.getElementById('program-filter');
        if (program) {
            program.addEventListener('change', runFilter);
        }
        runFilter();
    });
});

/* Ampliación de certificados sin salir de la página. */
document.addEventListener('DOMContentLoaded', function () {
    const dialog = document.getElementById('certificate-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const image = document.getElementById('certificate-image');
    document.querySelectorAll('[data-certificate]').forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            image.src = link.href;
            dialog.showModal();
        });
    });
    document.getElementById('close-certificate').addEventListener('click', function () {
        dialog.close();
    });
});


/* Fotografías oficiales: conservar una imagen local si falla la conexión. */
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img[data-fallback]').forEach(function (image) {
        function useFallback() {
            const fallback = image.dataset.fallback;
            if (!fallback) return;
            image.removeAttribute('data-fallback');
            image.src = fallback;
            const certificate = image.closest('[data-certificate]');
            if (certificate) certificate.href = fallback;
        }
        image.addEventListener('error', useFallback, { once: true });
        if (image.complete && image.naturalWidth === 0) useFallback();
    });
});
