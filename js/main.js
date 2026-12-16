
/* Navegación, carrusel y accesibilidad. */
/* Mejoras: Susana Rubi Gonzales Valverde */

$(function () {

    const $nav = $('#nav');

    $('.menu-toggle').on('click', function () {
        const open = $nav.toggleClass('open').hasClass('open');
        $(this).attr('aria-expanded', open);
    });

    $('.nav-group').on('toggle', function () {
        if (this.open) {
            $('.nav-group').not(this).prop('open', false);
        }
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            $('.nav-group').prop('open', false);
            $nav.removeClass('open');
            $('.menu-toggle').attr('aria-expanded', 'false');
        }
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest('header').length) {
            $('.nav-group').prop('open', false);
        }
    });

    $(window).on('scroll', function () {
        $('.back').toggle(window.scrollY > 450);
    });

    $('.back').on('click', () => window.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth'
    }));

    // Control de imágenes externas.

    $('img').on('error', function () {
        if (this.closest('.identity')) {
            $(this).replaceWith($('<strong>').text('IES RFA'));
        } else {
            $(this).hide();
        }
    });

    /* ==========================================
       CARRUSEL PRINCIPAL - TRES IMÁGENES DISTINTAS
       ========================================== */

    const slides = [

        [
            'El futuro no se espera.',
            'Se construye.',
            'Explora nuestros programas de estudios técnicos profesionales y potencia tu talento con una formación pública de calidad, moderna y con enfoque en el mundo laboral.',
            'cei.jpg',
            'Laboratorio de informática'
        ],

        [
            'Formamos talento.',
            'Transformamos el futuro.',
            'Conoce las oportunidades de formación tecnológica.',
            'adm.jpg',
            'Aula de Administración'
        ],

        [
            'Tu talento.',
            'Tu próximo paso.',
            'Consulta los programas y las convocatorias institucionales.',
            'ete.jpg',
            'Prácticas de Enfermería Técnica'
        ]

    ];

    let index = 0, timer = null;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    // Mantener estable la altura de los textos.

    const title = document.getElementById('hero-title'),
          description = document.getElementById('hero-text');

    let titleLayers = [], textLayers = [];

    if (title && description) {

        function layers(element, build) {

            const group = document.createElement('div');

            group.className = 'slide-stack';
            element.replaceWith(group);

            return slides.map((slide, i) => {

                const item = element.cloneNode(false);

                item.removeAttribute('id');
                item.classList.add('slide-layer');

                build(item, slide);

                item.classList.toggle('is-active', i === 0);

                item.setAttribute(
                    'aria-hidden',
                    String(i !== 0)
                );

                group.append(item);

                return item;

            });

        }

        titleLayers = layers(title, (el, s) => {

            el.append(
                document.createTextNode(s[0]),
                document.createElement('br')
            );

            const em = document.createElement('em');

            em.textContent = s[1];

            el.append(em);

        });

        textLayers = layers(description, (el, s) => {
            el.textContent = s[2];
        });

    }

    /* MOSTRAR DIAPOSITIVA */

    function show(n) {

        index = (n + slides.length) % slides.length;

        const s = slides[index];

        [titleLayers, textLayers].forEach(list =>

            list.forEach((el, i) => {

                el.classList.toggle(
                    'is-active',
                    i === index
                );

                el.setAttribute(
                    'aria-hidden',
                    String(i !== index)
                );

            })

        );

        $('#hero-photo').show().attr({

            src: 'https://istrfa.edu.pe/web/admin/img/carreras/' + s[3],

            alt: s[4]

        });

        $('#slide-num').text(
            '0' + (index + 1) + ' / 03'
        );

    }

    /* REPRODUCCIÓN AUTOMÁTICA */

    function start() {

        if (!timer) {
            timer = setInterval(
                () => show(index + 1),
                8000
            );
        }

        $('#pause')
            .text('Ⅱ')
            .attr('aria-label', 'Pausar carrusel');

    }

    function stop() {

        clearInterval(timer);

        timer = null;

        $('#pause')
            .text('▶')
            .attr('aria-label', 'Reproducir carrusel');

    }

    /* CONTROLES DEL CARRUSEL */

    if (title) {

        $('#prev').on('click', () => {

            stop();
            show(index - 1);

        });

        $('#next').on('click', () => {

            stop();
            show(index + 1);

        });

        $('#pause').on('click', () =>

            timer ? stop() : start()

        );

        if (reduced) {
            stop();
        } else {
            start();
        }

    }

    /* CONTADORES INSTITUCIONALES */

    if ('IntersectionObserver' in window && !reduced) {

        const obs = new IntersectionObserver(entries =>

            entries.forEach(e => {

                if (e.isIntersecting) {

                    const el = e.target,
                          n = Number(el.dataset.count);

                    let startTime;

                    function step(t) {

                        startTime ??= t;

                        const f = Math.min(
                            (t - startTime) / 700,
                            1
                        );

                        el.textContent = Math.round(f * n);

                        if (f < 1) {
                            requestAnimationFrame(step);
                        }

                    }

                    requestAnimationFrame(step);

                    obs.unobserve(el);

                }

            })

        );

        document.querySelectorAll('[data-count]')
            .forEach(el => obs.observe(el));

    }

});

/* BUSCADOR DE LOS DIRECTORIOS LOCALES */

$(function () {

    $('#directory-search').on('input', function () {

        const q = this.value.toLocaleLowerCase('es');

        $('.directory-list .editor-card').each(function () {

            $(this).toggle(

                $(this).text()
                    .toLocaleLowerCase('es')
                    .includes(q)

            );

        });

    });

});
