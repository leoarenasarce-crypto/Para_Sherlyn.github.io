
// ELEMENTOS DE LA PÁGINA
const entrada = document.getElementById("entrada");
const puerta = document.getElementById("puerta");
const botonAbrir = document.getElementById("abrirPuerta");

const contenido = document.getElementById("contenido");
const decoracionFiesta = document.getElementById("decoracionFiesta");

const musica = document.getElementById("musica");
const video = document.getElementById("videoCumple");

const botonRepetir = document.getElementById("repetirVideo");
const confeti = document.getElementById("confeti");

const cartas = document.querySelectorAll(".carta");

let cambiandoCarta = false;

// MOSTRAR UNA CARTA
function mostrarCarta(numero) {
    cartas.forEach((carta) => {
        carta.classList.remove("activa");
    });

    const cartaActual = document.getElementById("carta" + numero);

    cartaActual.classList.add("activa");

    // En el video, la música se detiene.
    if (numero === 3) {
    musica.pause();
    video.pause();
    video.currentTime = 0;
    botonRepetir.style.display = "none";
}

    // En la última diapositiva vuelve la música.
    if (numero === 4) {
        video.pause();

        musica.volume = 0.35;

        const reproduccionMusica = musica.play();

        if (reproduccionMusica !== undefined) {
            reproduccionMusica.catch(() => {
                console.log("El navegador necesita iniciar el audio.");
            });
        }

        botonRepetir.style.display = "inline-block";

        lanzarConfeti();
    }
}

// ABRIR LA PUERTA
botonAbrir.addEventListener("click", () => {

    puerta.classList.add("abierta");

    // La música comienza con el primer clic.
    musica.volume = 0.35;

    const reproduccion = musica.play();

    if (reproduccion !== undefined) {
        reproduccion.catch(() => {
            console.log("No se pudo iniciar la música.");
        });
    }

    botonAbrir.disabled = true;

    // Esperar a que termine la animación de la puerta.
    setTimeout(() => {

        entrada.style.display = "none";

        contenido.classList.remove("oculto");
        decoracionFiesta.style.display = "block";

        mostrarCarta(1);

        lanzarConfeti();

    }, 1800);
});

// BOTONES PARA AVANZAR ENTRE CARTAS
const botonesSiguiente = document.querySelectorAll(".siguiente");

botonesSiguiente.forEach((boton) => {

    boton.addEventListener("click", () => {

        if (cambiandoCarta) {
            return;
        }

        cambiandoCarta = true;

        const siguienteNumero = Number(boton.dataset.siguiente);

        const cartaActual = document.querySelector(".carta.activa");

        cartaActual.style.opacity = "0";
        cartaActual.style.transform = "translateY(-15px)";

        setTimeout(() => {

            cartaActual.style.opacity = "";
            cartaActual.style.transform = "";

            mostrarCarta(siguienteNumero);

            cambiandoCarta = false;

        }, 400);
    });
});

// CUANDO TERMINA EL VIDEO
video.addEventListener("ended", () => {

    // Pequeña pausa antes de mostrar el cierre.
    setTimeout(() => {

        mostrarCarta(4);

    }, 700);
});

// VOLVER A VER EL VIDEO DESDE LA DIAPOSITIVA FINAL
botonRepetir.addEventListener("click", () => {

    musica.pause();

    mostrarCarta(3);
});

// GENERADOR DE CONFETI
function lanzarConfeti() {

    const emojis = ["🎉", "✨", "🌸", "💗", "🎊", "🌷", "🎂"];

    for (let i = 0; i < 35; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        particula.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        particula.style.left = Math.random() * 100 + "%";

        particula.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        particula.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        particula.style.animationDelay =
            (Math.random() * 2) + "s";

        confeti.appendChild(particula);

        // Eliminar cada partícula cuando termina su animación.
        setTimeout(() => {
            particula.remove();
        }, 7000);
    }
}