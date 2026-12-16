document.addEventListener('DOMContentLoaded', () => {
 const cards = [...document.querySelectorAll('.rg-card')];
 const items = [...document.querySelectorAll('.rg-card,.rg-distinction')];
 const search = document.querySelector('#rg-search');
 const dialog = document.querySelector('#rg-dialog');
 const image = document.querySelector('#rg-image');
 const msg = document.querySelector('#rg-message');
 let filter = 'todos', active = null, zoom = 100;
 const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
 function render() {
   items.forEach(item => { item.hidden = (filter !== 'todos' && item.dataset.kind !== filter) || !normalize(item.textContent).includes(normalize(search.value)); });
   document.querySelector('#rg-cert-section').hidden = !cards.some(c => !c.hidden);
   document.querySelector('#rg-dist-section').hidden = !items.some(c => c.dataset.kind === 'distinciones' && !c.hidden);
   document.querySelector('#rg-count').textContent = items.filter(c => !c.hidden).length + ' elementos visibles';
 }
 document.querySelectorAll('[data-kind-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.kindFilter; document.querySelectorAll('[data-kind-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button))); render(); }));
 search.addEventListener('input', render);
 function resize() { image.style.width = zoom + '%'; document.querySelector('#rg-zoom').textContent = zoom + '%'; }
 cards.forEach((card, index) => {
   const thumb = card.querySelector('img');
   const fallback = () => { if (!thumb.dataset.failed) { thumb.dataset.failed = 'true'; thumb.src = thumb.dataset.local; } };
   thumb.addEventListener('error', fallback);
   if (thumb.complete && !thumb.naturalWidth) fallback();
   card.querySelector('button').addEventListener('click', () => { active = thumb; zoom = 100; resize(); msg.textContent = ''; document.querySelector('#rg-dialog-title').textContent = 'Certificado y evidencia ' + (index + 1); image.src = thumb.src; dialog.showModal(); });
 });
 image.addEventListener('error', () => { if (active && image.src !== new URL(active.dataset.local, location.href).href) { image.src = active.dataset.local; msg.textContent = 'Se muestra la copia local disponible.'; } });
 document.querySelector('#rg-close').addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
 document.querySelector('#rg-plus').addEventListener('click', () => { zoom = Math.min(300, zoom + 25); resize(); });
 document.querySelector('#rg-minus').addEventListener('click', () => { zoom = Math.max(50, zoom - 25); resize(); });
 document.querySelector('#rg-download').addEventListener('click', async () => { if (!active) return; try { const r = await fetch(image.src); if (!r.ok) throw Error(); const blob = await r.blob(); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = image.src.split('/').pop(); a.click(); setTimeout(() => URL.revokeObjectURL(url), 2000); } catch { msg.textContent = 'No se pudo descargar el original desde el servidor. Puedes guardar la imagen con el menú del navegador.'; } });
 render();
});