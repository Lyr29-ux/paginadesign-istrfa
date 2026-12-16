
/* ============================================
   RFA VIRTUAL - ASISTENTE INSTITUCIONAL
   Autora: Susana Rubi Gonzales Valverde
   ============================================ */

(function () {

    // Detectar la raíz del proyecto automáticamente.
    // Permite funcionar desde index.html y pages/.

    const raiz = new URL(
        "../",
        document.currentScript.src
    );

    function ruta(archivo) {
        return new URL(archivo, raiz).href;
    }

    document.addEventListener("DOMContentLoaded", function () {

        if (document.getElementById("rfa-chat")) return;

        /* CREAR EL CHAT */

        const chat = document.createElement("div");
        chat.id = "rfa-chat";

        chat.innerHTML = `

            <section class="chat-panel"
                     id="rfa-chat-panel"
                     aria-label="Asistente virtual RFA"
                     hidden>

                <div class="chat-header">

                    <div class="chat-avatar">
                        <i class="fa-solid fa-robot"
                           aria-hidden="true"></i>
                    </div>

                    <div class="chat-heading">

                        <strong>RFA Virtual</strong>

                        <span class="chat-status">
                            Asistente institucional
                        </span>

                    </div>

                    <button type="button"
                            data-chat-close
                            aria-label="Minimizar chat">
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <button type="button"
                            data-chat-close
                            aria-label="Cerrar chat">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

                <div class="chat-line"></div>

                <div class="chat-messages">

                    <div class="chat-date">
                        Bienvenido al IES RFA
                    </div>

                    <div class="chat-message bot">
                        ¡Hola! 👋 Soy RFA Virtual,
                        tu asistente de orientación institucional.
                        ¿En qué puedo ayudarte hoy?
                    </div>

                    <div class="chat-options"></div>

                    <div class="chat-history"
                         role="log"
                         aria-live="polite"
                         style="display:flex;
                                flex-direction:column;
                                gap:12px;">
                    </div>

                </div>

                <form class="chat-form">

                    <input class="chat-input"
                           type="text"
                           placeholder="Escribe tu consulta..."
                           aria-label="Escribe tu consulta"
                           autocomplete="off"
                           maxlength="300"
                           required>

                    <button class="chat-send"
                            type="submit"
                            aria-label="Enviar mensaje">
                        <i class="fa-solid fa-paper-plane"
                           aria-hidden="true"></i>
                    </button>

                </form>

                <div class="chat-footer">
                    Asistente automático de orientación · IES RFA
                </div>

            </section>

            <button class="chat-launcher"
                    type="button"
                    aria-label="Abrir asistente virtual"
                    aria-controls="rfa-chat-panel"
                    aria-expanded="false">

                <i class="fa-solid fa-robot"
                   aria-hidden="true"></i>

                <span>¿Necesitas ayuda?</span>

            </button>

        `;

        document.body.appendChild(chat);

        const panel = chat.querySelector(".chat-panel");
        const launcher = chat.querySelector(".chat-launcher");
        const mensajes = chat.querySelector(".chat-messages");
        const historial = chat.querySelector(".chat-history");
        const opciones = chat.querySelector(".chat-options");
        const formulario = chat.querySelector(".chat-form");
        const entrada = chat.querySelector(".chat-input");

        /* BASE DE CONOCIMIENTOS */

        const conocimientos = [

            {
                titulo: "CEPRETEC 2027",
                icono: "fa-book-open",

                claves: /cepre|verano|preparacion|pre tecnologico/,

                respuesta:
                    "¡Prepara tu futuro profesional! 🎓 " +
                    "Consulta la información de CEPRETEC 2027, " +
                    "los requisitos y las novedades de la convocatoria.",

                enlaces: [
                    ["Información CEPRETEC", "pages/cepretec.html"]
                ]
            },

            {
                titulo: "Programas de estudios",
                icono: "fa-graduation-cap",

                claves: /carrera|programa|especialidad|que estudiar|oferta academica/,

                respuesta:
                    "El IES RFA cuenta con ocho programas de estudios: " +
                    "Administración de Empresas, Arquitectura de TI, " +
                    "Contabilidad, Electricidad Industrial, " +
                    "Electrónica Industrial, Enfermería Técnica, " +
                    "Mecánica de Producción Industrial y " +
                    "Mecatrónica Automotriz.",

                enlaces: [
                    ["Explorar las carreras", "index.html#programas"]
                ]
            },

            {
                titulo: "Admisión y matrícula",
                icono: "fa-clipboard-list",

                claves: /admision|matricula|postular|inscrip|ingreso|examen|requisitos/,

                respuesta:
                    "Puedes consultar los requisitos de ingreso, " +
                    "el proceso de admisión y la información " +
                    "de matrícula en las siguientes páginas.",

                enlaces: [
                    ["Información de admisión", "pages/admision.html"],
                    ["Información de matrícula", "pages/matricula.html"]
                ]
            },

            {
                titulo: "Campus virtual",
                icono: "fa-laptop",

                claves: /campus|aula virtual|chamilo|curso virtual/,

                respuesta:
                    "Ingresa al campus virtual para acceder " +
                    "a tus cursos, materiales y actividades académicas.",

                enlaces: [
                    ["Ingresar al campus virtual",
                     "https://campusiesrfa.com/"]
                ]
            },

            {
                titulo: "Trámites y certificados",
                icono: "fa-file-lines",

                claves: /tramite|certificado|constancia|documento|tupa|tarifario|costo|precio|pago/,

                respuesta:
                    "Consulta el TUPA y el tarifario institucional " +
                    "para conocer los procedimientos, requisitos " +
                    "y costos publicados.",

                enlaces: [
                    ["Consultar TUPA", "pages/tupa.html"],
                    ["Consultar tarifario", "pages/tarifario.html"]
                ]
            },

            {
                titulo: "Contacto y ubicación",
                icono: "fa-location-dot",

                claves: /contacto|telefono|ubicacion|direccion|horario|donde|correo/,

                respuesta:
                    "📍 Elvira García y García 755, Chiclayo.\n" +
                    "Horario publicado: lunes a viernes, " +
                    "de 08:00 a 17:00.",

                enlaces: [
                    ["Información de contacto", "pages/contacto.html"],
                    ["Mesa de partes",
                     "mailto:mesadepartes@istrfa.edu.pe"]
                ]
            },

            {
                titulo: "Biblioteca",
                icono: "fa-book",

                claves: /biblioteca|libros|lectura/,

                respuesta:
                    "Conoce los recursos académicos y los " +
                    "servicios de nuestra biblioteca institucional.",

                enlaces: [
                    ["Visitar biblioteca", "pages/biblioteca.html"]
                ]
            },

            {
                titulo: "Bolsa laboral",
                icono: "fa-briefcase",

                claves: /empleo|trabajo|bolsa laboral|practicas/,

                respuesta:
                    "Consulta la sección de bolsa laboral " +
                    "para conocer los servicios y oportunidades publicados.",

                enlaces: [
                    ["Visitar bolsa laboral", "pages/bolsa-laboral.html"]
                ]
            },

            {
                titulo: "Becas",
                icono: "fa-award",

                claves: /beca|credito|ayuda economica/,

                respuesta:
                    "Puedes consultar la información institucional " +
                    "sobre becas y créditos en esta sección.",

                enlaces: [
                    ["Consultar becas", "pages/becas.html"]
                ]
            },

            {
                titulo: "Intranet",
                icono: "fa-network-wired",

                claves: /intranet|notas|calificaciones/,

                respuesta:
                    "Puedes acceder a la intranet institucional " +
                    "desde el siguiente enlace.",

                enlaces: [
                    ["Ingresar a intranet",
                     "https://intranet.istrfa.edu.pe/"]
                ]
            }

        ];

        /* NORMALIZAR LAS CONSULTAS */

        function normalizar(texto) {

            return texto
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .trim();

        }

        /* MOSTRAR Y OCULTAR CHAT */

        function abrirChat() {

            panel.hidden = false;
            sessionStorage.setItem("rfa_chat_abierto", "true");

            launcher.setAttribute("aria-expanded", "true");
            launcher.setAttribute(
                "aria-label",
                "Minimizar asistente virtual"
            );

            launcher.querySelector("i").className =
                "fa-solid fa-xmark";

            launcher.querySelector("span").textContent =
                "Cerrar asistente";

            desplazar();

        }

        function cerrarChat() {

            panel.hidden = true;
            sessionStorage.removeItem("rfa_chat_abierto");

            launcher.setAttribute("aria-expanded", "false");
            launcher.setAttribute(
                "aria-label",
                "Abrir asistente virtual"
            );

            launcher.querySelector("i").className =
                "fa-solid fa-robot";

            launcher.querySelector("span").textContent =
                "¿Necesitas ayuda?";

            launcher.focus();

        }

        launcher.addEventListener("click", function () {

            if (panel.hidden) {
                abrirChat();
            } else {
                cerrarChat();
            }

        });

        chat.querySelectorAll("[data-chat-close]")
            .forEach(function (boton) {

                boton.addEventListener("click", cerrarChat);

            });

        chat.addEventListener("keydown", function (evento) {

            if (evento.key === "Escape" && !panel.hidden) {
                cerrarChat();
            }

        });

        /* CREAR MENSAJES */

        function agregarMensaje(texto, tipo, enlaces = []) {

            const mensaje = document.createElement("div");

            mensaje.className = "chat-message " + tipo;
            mensaje.textContent = texto;
            mensaje.style.whiteSpace = "pre-line";

            enlaces.forEach(function (enlace) {

                const link = document.createElement("a");

                link.className = "chat-link";
                link.textContent = enlace[0] + " →";
                link.href = ruta(enlace[1]);

                if (link.origin !== location.origin &&
                    link.protocol === "https:") {

                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

                }

                mensaje.appendChild(link);

            });

            historial.appendChild(mensaje);

            desplazar();

        }

        /* DESPLAZAMIENTO AUTOMÁTICO */

        function desplazar() {

            mensajes.scrollTop = mensajes.scrollHeight;

        }

        /* RESPUESTAS AUTOMÁTICAS */

        function responder(pregunta) {

            const texto = normalizar(pregunta);

            const resultado = conocimientos.find(
                tema => tema.claves.test(texto)
            );

            if (resultado) {

                agregarMensaje(
                    resultado.respuesta,
                    "bot",
                    resultado.enlaces
                );

            } else if (/\b(hola|buenas|buenos dias)\b/.test(texto)) {

                agregarMensaje(
                    "¡Hola! 😊 Es un gusto ayudarte. " +
                    "¿Deseas conocer nuestras carreras, " +
                    "CEPRETEC, admisión o trámites?",
                    "bot"
                );

            } else if (/\b(gracias|muchas gracias)\b/.test(texto)) {

                agregarMensaje(
                    "¡Con mucho gusto! Estoy aquí para orientarte " +
                    "cuando lo necesites. 💛",
                    "bot"
                );

            } else {

                agregarMensaje(
                    "Por el momento no tengo una respuesta " +
                    "específica para esa consulta. Puedes preguntarme " +
                    "sobre carreras, admisión, CEPRETEC, biblioteca, " +
                    "trámites o servicios institucionales.",
                    "bot",
                    [
                        ["Contactar con el instituto",
                         "pages/contacto.html"]
                    ]
                );

            }

        }

        /* ENVIAR CONSULTAS */

        function enviar(texto) {

            const pregunta = texto.trim();

            if (!pregunta) return;

            agregarMensaje(pregunta, "user");

            entrada.value = "";

            responder(pregunta);

        }

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            enviar(entrada.value);

        });

        /* GENERAR PREGUNTAS FRECUENTES */

        conocimientos.slice(0, 6).forEach(function (tema) {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "chat-option";

            const icono = document.createElement("i");
            icono.className = "fa-solid " + tema.icono;
            icono.setAttribute("aria-hidden", "true");

            const texto = document.createElement("span");
            texto.textContent = tema.titulo;

            const flecha = document.createElement("i");
            flecha.className = "fa-solid fa-chevron-right";
            flecha.setAttribute("aria-hidden", "true");

            boton.append(icono, texto, flecha);

            boton.addEventListener("click", function () {

                agregarMensaje(tema.titulo, "user");

                agregarMensaje(
                    tema.respuesta,
                    "bot",
                    tema.enlaces
                );

            });

            opciones.appendChild(boton);

        });
        /* Recuperar el estado del asistente */

if (sessionStorage.getItem("rfa_chat_abierto") === "true") {
    abrirChat();
}

    });

})();
