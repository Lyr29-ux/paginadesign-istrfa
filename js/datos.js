
/* AJAX GET: JSON para programas/noticias y XML para documentos. */
/* Mejoras de diseño: Susana Rubi Gonzales Valverde */

$(function () {

    const root = $('body').attr('data-root') || '';

    const norm = s => String(s ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    /* CARGA DE INFORMACIÓN */

    function load(file, type, $box, render) {

        $.ajax({

            url: root + 'data/' + file,
            type: 'GET',
            dataType: type,

            beforeSend: () => {
                $box.text('Cargando información…')
                    .attr('aria-busy', 'true');
            },

            success: render,

            error: () => {
                $box.text(
                    'No se pudo cargar la información. Abre el proyecto con un servidor HTTP local.'
                );
            },

            complete: () => {
                $box.attr('aria-busy', 'false');
            }

        });

    }

    /* ==========================================
       PROGRAMAS DE ESTUDIOS
       ========================================== */

    if ($('#program-grid').length) {

        const $box = $('#program-grid');

        let rows = [];

        const iconos = {

            'administracion': 'fa-briefcase',
            'arquitectura-ti': 'fa-laptop-code',
            'contabilidad': 'fa-calculator',
            'electricidad': 'fa-bolt',
            'electronica': 'fa-microchip',
            'enfermeria': 'fa-heart-pulse',
            'mecanica': 'fa-gears',
            'mecatronica': 'fa-car-side'

        };

        function render() {

            const q = norm($('#program-search').val());
            const a = $('#area').val();

            $box.empty();

            rows.filter(x =>

                (!a || x.area === a) &&

                norm(
                    x.nombre + ' ' +
                    x.descripcion + ' ' +
                    x.area
                ).includes(q)

            ).forEach(x => {

                const $art = $('<article>')
                    .addClass('program-card')
                    .attr('data-area', norm(x.area));

                const $image = $('<div>')
                    .addClass('program-image');

                const $fallback = $('<span>')
                    .attr('aria-hidden', 'true')
                    .text(x.icono || '');

                $image.append($fallback);

                if (x.imagen) {

                    $('<img>').attr({

                        src: x.imagen,

                        alt: 'Fotografía institucional de ' +
                             x.nombre,

                        loading: 'lazy'

                    }).on('error', function () {

                        $(this).remove();

                    }).appendTo($image);

                } else {

                    $image.append(
                        $('<small>').text('Fotografía pendiente')
                    );

                }

                const $icon = $('<div>')
                    .addClass('program-icon')
                    .attr('aria-hidden', 'true')
                    .append(

                        $('<i>').addClass(

                            'fa-solid ' +

                            (iconos[x.slug] ||
                             'fa-graduation-cap')

                        )

                    );

                const $area = $('<span>')
                    .addClass('eyebrow program-area')
                    .text(x.area);

                const $link = $('<a>')
                    .addClass('program-link')
                    .attr(

                        'href',

                        root + 'pages/' + x.slug + '.html'

                    )
                    .append(

                        $('<span>').text('Conocer programa'),

                        $('<i>')
                            .addClass('fa-solid fa-arrow-right')
                            .attr('aria-hidden', 'true')

                    );

                const $content = $('<div>')
                    .addClass('program-content')
                    .append(

                        $icon,

                        $area,

                        $('<h3>').text(x.nombre),

                        $('<p>').text(x.descripcion),

                        $link

                    );

                $box.append(

                    $art.append($image, $content)

                );

            });

            if (!$box.children().length) {

                $box.append(

                    $('<p>')
                        .addClass('empty')
                        .text(
                            'No hay programas que coincidan con tu búsqueda.'
                        )

                );

            }

        }

        load('programas.json', 'json', $box, data => {

            rows = data;

            render();

        });

        $('#program-search,#area')
            .on('input change', render);

    }

    /* ==========================================
       NOTICIAS Y ACTUALIDAD - DISEÑO PREMIUM
       ========================================== */

    if ($('#news-grid').length) {

        const $box = $('#news-grid');

        const portada =
            $box.closest('.rfa-actualidad').length > 0;

        let rows = [];

        /* FOTOGRAFÍAS Y DESCRIPCIONES */

        const detalles = [

            {
                clave: 'jayanca',

                imagen: 'visita-jayanca.jpg',

                descripcion:
                    'Una visita estudiantil para conocer nuestra institución y su oferta educativa.'
            },

            {
                clave: 'reunion de directores',

                imagen: 'reunion-directores.jpg',

                descripcion:
                    'Encuentro de directores de institutos de educación superior de Lambayeque.'
            },

            {
                clave: 'ceremonia de titulacion',

                imagen: 'ceremonia-titulacion.jpg',

                descripcion:
                    'Celebramos el esfuerzo y los logros de nuestros nuevos profesionales técnicos.'
            }

        ];

        function render() {

            const q = norm(
                $('#news-search').val() || ''
            );

            $box.empty();

            let noticias = rows.filter(x =>
                norm(x.titulo).includes(q)
            );

            /* MOSTRAR TRES NOTICIAS EN LA PORTADA */

            if (portada) {

                noticias = noticias.slice(0, 3);

            }

            noticias.forEach(x => {

                const fecha = String(x.fecha || '')
                    .split('-')
                    .reverse()
                    .join('/');

                /* DETECTAR LA NOTICIA */

                const detalle = detalles.find(item =>
                    norm(x.titulo).includes(item.clave)
                );

                const imagen = detalle
                    ? root + 'img/noticias/' + detalle.imagen
                    : x.imagen;

                /* CONSERVAR LAS PÁGINAS INTERIORES */

                if (!portada) {

                    const $imagen = $('<div>')
                        .addClass('news-card-image')
                        .append(

                            $('<img>').attr({

                                src: imagen,

                                alt: x.titulo,

                                loading: 'lazy',

                                decoding: 'async'

                            }),

                            $('<time>')
                                .addClass('news-card-image-date')
                                .attr('datetime', x.fecha)
                                .text(fecha)

                        );

                    $box.append(

                        $('<article>')
                            .addClass('news-card')
                            .append(

                                $imagen,

                                $('<time>')
                                    .attr('datetime', x.fecha)
                                    .text(fecha),

                                $('<h3>').text(x.titulo),

                                $('<a>')
                                    .attr('href', x.url)
                                    .text('Leer publicación oficial ↗')

                            )

                    );

                    return;

                }

                /* CREAR TARJETA */

                const $art = $('<article>')
                    .addClass('news-card');

                /* FOTOGRAFÍA */

                const $imagen = $('<div>')
                    .addClass('noticia-imagen')
                    .append(

                        $('<i>')
                            .addClass('fa-solid fa-newspaper')
                            .attr('aria-hidden', 'true')

                    );

                if (imagen) {

                    $('<img>').attr({

                        src: imagen,

                        alt: x.titulo,

                        loading: 'lazy',

                        decoding: 'async'

                    }).on('error', function () {

                        $(this).remove();

                    }).appendTo($imagen);

                }

                /* FECHA CON ETIQUETA ROJA */

                const $fecha = $('<time>')
                    .addClass('noticia-fecha')
                    .attr('datetime', x.fecha)
                    .append(

                        $('<i>')
                            .addClass('fa-solid fa-calendar-days')
                            .attr('aria-hidden', 'true'),

                        $('<span>').text(fecha)

                    );

                /* ENLACE A LA PUBLICACIÓN */

                const $link = $('<a>')
                    .addClass('noticia-link')
                    .attr({

                        href: x.url,

                        'aria-label':
                            'Leer publicación: ' + x.titulo

                    })
                    .append(

                        $('<span>')
                            .text('Leer publicación ↗'),

                        $('<i>')
                            .addClass('fa-solid fa-arrow-right')
                            .attr('aria-hidden', 'true')

                    );

                /* CONTENIDO DE LA NOTICIA */

                const $contenido = $('<div>')
                    .addClass('noticia-contenido')
                    .append(

                        $fecha,

                        $('<h3>').text(x.titulo),

                        $('<p>').text(

                            x.descripcion ||

                            (detalle
                                ? detalle.descripcion
                                : 'Conoce los detalles de esta publicación institucional.')

                        ),

                        $link

                    );

                /* AGREGAR TARJETA */

                $box.append(

                    $art.append(

                        $imagen,

                        $contenido

                    )

                );

            });

            if (!$box.children().length) {

                $box.text(
                    'No hay noticias que coincidan.'
                );

            }

        }

        load('noticias.json', 'json', $box, data => {

            rows = data;

            render();

        });

        $('#news-search').on('input', render);

    }

    /* ==========================================
       DOCUMENTOS INSTITUCIONALES
       ========================================== */

    if ($('#doc-list').length) {

        const $box = $('#doc-list');

        let rows = [];

        function render() {

            const q = norm($('#doc-search').val());

            const year = $('#doc-year').val();

            $box.empty();

            rows.filter(x =>

                (!year || x.year === year) &&

                norm(x.name).includes(q)

            ).forEach(x => {

                $box.append(

                    $('<a>')
                        .attr('href', x.url)
                        .append(

                            $('<span>').text(x.name),

                            $('<span>').text(
                                x.year + ' · Ver índice ↗'
                            )

                        )

                );

            });

            if (!$box.children().length) {

                $box.text(
                    'No hay documentos que coincidan.'
                );

            }

        }

        load('documentos.xml', 'xml', $box, xml => {

            $(xml).find('documento').each(function () {

                rows.push({

                    name: $(this).find('nombre').text(),

                    year: $(this).find('anio').text(),

                    url: $(this).find('url').text()

                });

            });

            render();

        });

        $('#doc-search,#doc-year')
            .on('input change', render);

    }

});
