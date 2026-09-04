document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // ELEMENTOS DE LA GALERÍA
    // ==============================

    const botonesGaleria = document.querySelectorAll(".boton-galeria");

    const modal = document.getElementById("galeria-modal");
    const imagen = document.getElementById("galeria-imagen");
    const video = document.getElementById("galeria-video");

    const cerrar = document.getElementById("cerrar-galeria");
    const anterior = document.getElementById("anterior-galeria");
    const siguiente = document.getElementById("siguiente-galeria");


    // ==============================
    // CONTENIDO DE LAS GALERÍAS
    // ==============================

    const galerias = {

        platos: [
            "croquetas.jpg",
            "mejillones.jpg",
            "pescados.jpg",
            "pimientos padron.jpg",
            "pulpo.jpg",
            "raxo.jpg",
            "zamburiñas.jpg"
        ],

        ambiente: [
            "palmera.jpg",
            "puesta-de-sol.jpg",
            "mesa.mp4"
        ],

        experiencias: [
            "mojito.jpg",
            "experiencia1.1.jpg",
            "experiencia1.2.jpg",
            "experiencia1.mp4"
        ]

    };


    // ==============================
    // VARIABLES
    // ==============================

    let contenidoActual = [];
    let posicionActual = 0;


    // ==============================
    // MOSTRAR CONTENIDO
    // ==============================

    function mostrarContenido() {

        const archivo = contenidoActual[posicionActual];

        if (archivo.endsWith(".mp4")) {

            imagen.style.display = "none";

            video.style.display = "block";
            video.src = archivo;

            video.load();
            video.play();

        } else {

            video.pause();
            video.removeAttribute("src");
            video.style.display = "none";

            imagen.style.display = "block";
            imagen.src = archivo;

        }

    }


    // ==============================
    // ABRIR GALERÍA
    // ==============================

    botonesGaleria.forEach((boton) => {

        boton.addEventListener("click", (evento) => {

            evento.preventDefault();

            const nombreGaleria = boton.dataset.galeria;

            contenidoActual = galerias[nombreGaleria];

            posicionActual = 0;

            mostrarContenido();

            modal.classList.add("activa");

        });

    });


    // ==============================
    // SIGUIENTE
    // ==============================

    siguiente.addEventListener("click", () => {

        posicionActual++;

        if (posicionActual >= contenidoActual.length) {
            posicionActual = 0;
        }

        mostrarContenido();

    });


    // ==============================
    // ANTERIOR
    // ==============================

    anterior.addEventListener("click", () => {

        posicionActual--;

        if (posicionActual < 0) {
            posicionActual = contenidoActual.length - 1;
        }

        mostrarContenido();

    });


    // ==============================
    // CERRAR
    // ==============================

    cerrar.addEventListener("click", () => {

        modal.classList.remove("activa");

        video.pause();
        video.removeAttribute("src");

    });


    // ==============================
    // CERRAR CON ESC Y PASAR CON FLECHAS
    // ==============================

    document.addEventListener("keydown", (evento) => {

    // Si la galería no está abierta, no hacemos nada
    if (!modal.classList.contains("activa")) {
        return;
    }

    // Tecla ESC → cerrar galería
    if (evento.key === "Escape") {
        modal.classList.remove("activa");
        video.pause();
        video.removeAttribute("src");
    }

    // Flecha derecha → siguiente contenido
    if (evento.key === "ArrowRight") {
        posicionActual++;

        if (posicionActual >= contenidoActual.length) {
            posicionActual = 0;
        }

        mostrarContenido();
    }

    // Flecha izquierda → contenido anterior
    if (evento.key === "ArrowLeft") {
        posicionActual--;

        if (posicionActual < 0) {
            posicionActual = contenidoActual.length - 1;
        }

        mostrarContenido();
    }
});


    console.log("Galería completa preparada");

});