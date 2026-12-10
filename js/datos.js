/* AJAX GET: JSON para programas/noticias y XML para documentos. */
$(function () {
    const root = $('body').attr('data-root') || '';
    const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    function load(file, type, $box, render) {
        $.ajax({
            url: root + 'data/' + file,
            type: 'GET',
            dataType: type,
            beforeSend: () => {
                $box.text('Cargando información…').attr('aria-busy', 'true');
            },
            success: render,
            error: () => {
                $box.text('No se pudo cargar la información. Abre el proyecto con un servidor HTTP local.');
            },
            complete: () => {
                $box.attr('aria-busy', 'false');
            }
        });
    }
    if ($('#program-grid').length) {
        const $box = $('#program-grid');
        let rows = [];
        function render() {
            let q = norm($('#program-search').val()), a = $('#area').val();
            $box.empty();
            rows.filter(x => (!a || x.area === a) && norm(x.nombre + ' ' + x.descripcion + ' ' + x.area).includes(q)).forEach(x => {
                const $art = $('<article>').addClass('program-card');
                const $image = $('<div>').addClass('program-image').append($('<span>').attr('aria-hidden', 'true').text(x.icono));
                if (x.imagen) {
                    $('<img>').attr({ src: x.imagen, alt: 'Fotografía institucional de ' + x.nombre, loading: 'lazy' }).on('error', function () {
                        $(this).remove();
                    }).appendTo($image);
                }
                else {
                    $image.append($('<small>').text('Fotografía pendiente'));
                }
                const $content = $('<div>').addClass('program-content').append($('<span>').addClass('eyebrow').text(x.area), $('<h3>').text(x.nombre), $('<p>').text(x.descripcion), $('<a>').attr('href', root + 'pages/' + x.slug + '.html').text('Conocer programa ↗'));
                $box.append($art.append($image, $content));
            });
            if (!$box.children().length)
                $box.append($('<p>').addClass('empty').text('No hay programas que coincidan.'));
        }
        load('programas.json', 'json', $box, data => {
            rows = data;
            render();
        });
        $('#program-search,#area').on('input change', render);
    }
    if ($('#news-grid').length) {
        const $box = $('#news-grid');
        let rows = [];
        function render() {
            const q = norm($('#news-search').val() || '');
            $box.empty();
            rows.filter(x => norm(x.titulo).includes(q)).forEach(x => {
                $box.append($('<article>').addClass('news-card').append($('<time>').attr('datetime', x.fecha).text(x.fecha.split('-').reverse().join('/')), $('<h3>').text(x.titulo), $('<a>').attr('href', x.url).text('Leer publicación oficial ↗')));
            });
            if (!$box.children().length)
                $box.text('No hay noticias que coincidan.');
        }
        load('noticias.json', 'json', $box, data => {
            rows = data;
            render();
        });
        $('#news-search').on('input', render);
    }
    if ($('#doc-list').length) {
        const $box = $('#doc-list');
        let rows = [];
        function render() {
            const q = norm($('#doc-search').val()), year = $('#doc-year').val();
            $box.empty();
            rows.filter(x => (!year || x.year === year) && norm(x.name).includes(q)).forEach(x => $box.append($('<a>').attr('href', x.url).append($('<span>').text(x.name), $('<span>').text(x.year + ' · Ver índice ↗'))));
            if (!$box.children().length)
                $box.text('No hay documentos que coincidan.');
        }
        load('documentos.xml', 'xml', $box, xml => {
            $(xml).find('documento').each(function () {
                rows.push({ name: $(this).find('nombre').text(), year: $(this).find('anio').text(), url: $(this).find('url').text() });
            });
            render();
        });
        $('#doc-search,#doc-year').on('input change', render);
    }
});
