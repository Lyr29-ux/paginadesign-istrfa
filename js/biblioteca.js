const catalogSearch = document.getElementById('catalog-search');
const catalogCards = Array.from(document.querySelectorAll('.library-catalog-card'));
const catalogResults = document.getElementById('catalog-search-results');
const catalogEmpty = document.getElementById('catalog-empty');

if (!(catalogSearch instanceof HTMLInputElement)) {
    throw new Error('No se encontró el campo de búsqueda del catálogo.');
}

if (!catalogCards.length || !catalogResults || !catalogEmpty) {
    throw new Error('No se encontraron los elementos necesarios para filtrar los catálogos.');
}

function normalizeCatalogText(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
}

catalogSearch.addEventListener('input', function () {
    const query = normalizeCatalogText(catalogSearch.value.trim());
    let visibleCount = 0;

    catalogCards.forEach(function (card) {
        const title = card.querySelector('h3').textContent;
        const isMatch = normalizeCatalogText(title).includes(query);

        card.hidden = !isMatch;
        if (isMatch) {
            visibleCount += 1;
        }
    });

    catalogResults.textContent = visibleCount === 1
        ? '1 catálogo encontrado'
        : `${visibleCount} catálogos encontrados`;
    catalogEmpty.hidden = visibleCount > 0;
});
