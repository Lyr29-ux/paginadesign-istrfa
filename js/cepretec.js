
/* ==================================================
   FUNCIONAMIENTO DE LA VENTANA CEPRETEC 2027
   Autora: Susana Rubi Gonzales Valverde
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("cepretec-popup");

    const clave = "cepretec2027_visto";

    if (!popup || typeof popup.showModal !== "function") {
        return;
    }

    let visitado = false;

    try {
        visitado = sessionStorage.getItem(clave) === "true";
    } catch (error) {
        console.warn("Almacenamiento de sesión no disponible.");
    }

    // Mostrar la promoción al ingresar por primera vez.

    if (!visitado) {

        setTimeout(function () {

            popup.showModal();

            document.body.classList.add("cepretec-active");

            try {
                sessionStorage.setItem(clave, "true");
            } catch (error) {
                console.warn("No se pudo guardar la sesión.");
            }

        }, 1200);

    }

    // Recuperar el desplazamiento al cerrar.

    popup.addEventListener("close", function () {

        document.body.classList.remove("cepretec-active");

    });

    // Cerrar haciendo clic fuera de la ventana.

    popup.addEventListener("click", function (evento) {

        if (evento.target === popup) {

            const rect = popup.getBoundingClientRect();

            const fuera =
                evento.clientX < rect.left ||
                evento.clientX > rect.right ||
                evento.clientY < rect.top ||
                evento.clientY > rect.bottom;

            if (fuera) {
                popup.close();
            }

        }

    });

});
