(() => {
    const list = document.getElementById('gestion-list');
    const search = document.getElementById('gestion-search');
    const year = document.getElementById('gestion-year');
    const count = document.getElementById('gestion-count');
    const dialog = document.getElementById('gestion-dialog');
    const frame = document.getElementById('gestion-frame');
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    let documents = [];
    function openDocument(doc) {
        document.getElementById('gestion-title').textContent = doc.name;
        document.getElementById('gestion-direct').href = doc.url;
        frame.src = doc.url;
        dialog.showModal();
    }
    document.getElementById('gestion-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => frame.removeAttribute('src'));
    function render() {
        const q = normalize(search.value.trim());
        const matches = documents.filter(doc => (!year.value || doc.year === year.value) && normalize(`${doc.name} ${doc.resolution}`).includes(q));
        list.replaceChildren();
        count.textContent = `Mostrando ${matches.length} de ${documents.length} documentos`;
        if (!matches.length) {
            const empty = document.createElement('p');
            empty.className = 'gestion-empty';
            empty.textContent = 'No se encontraron documentos.';
            list.append(empty);
        }
        matches.forEach(doc => {
            const card = document.createElement('article');
            card.className = 'gestion-card';
            card.innerHTML = `<div class="gestion-icon" aria-hidden="true"><i class="fa-solid fa-file-pdf"></i></div><div><h2></h2><p class="gestion-meta"><i class="fa-regular fa-file-lines" aria-hidden="true"></i><span class="gestion-resolution"></span></p><p class="gestion-meta"><i class="fa-regular fa-calendar" aria-hidden="true"></i><span class="gestion-year-tag"></span></p><button class="gestion-open" type="button"><i class="fa-regular fa-eye" aria-hidden="true"></i> Ver documento</button></div>`;
            card.querySelector('h2').textContent = doc.name;
            card.querySelector('.gestion-resolution').textContent = doc.resolution;
            card.querySelector('.gestion-year-tag').textContent = 'Año: ' + doc.year;
            card.querySelector('button').addEventListener('click', () => openDocument(doc));
            list.append(card);
        });
    }
    search.addEventListener('input', render);
    year.addEventListener('change', render);
    fetch('../data/documentos.xml').then(response => {
        if (!response.ok) throw new Error('Catálogo no disponible');
        return response.text();
    }).then(source => {
        const xml = new DOMParser().parseFromString(source, 'application/xml');
        if (xml.querySelector('parsererror')) throw new Error('XML inválido');
        documents = [...xml.querySelectorAll('documento')].map(node => ({name: node.querySelector('nombre').textContent, year: node.querySelector('anio').textContent, resolution: node.querySelector('resolucion').textContent, url: node.querySelector('url').textContent}));
        [...new Set(documents.map(doc => doc.year))].sort().reverse().forEach(value => year.add(new Option(value, value)));
        render();
    }).catch(() => { list.textContent = 'No se pudo cargar el catálogo. Abre la página con Live Server.'; });
})();
