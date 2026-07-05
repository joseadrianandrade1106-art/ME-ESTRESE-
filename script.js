// ===========================
// PROYECTO ARIANA v3.0
// ===========================

// Pantalla de carga
const loadingScreen = document.getElementById("loading-screen");
const loadingText = document.getElementById("loadingText");

// Contenido principal
const app = document.getElementById("app");

// Secciones
const inicio = document.getElementById("inicio");
const nivel1 = document.getElementById("nivel1");
const nivel2 = document.getElementById("nivel2");
const esteAnio = document.getElementById("esteAnio");
const dibujo = document.getElementById("dibujo");
const promo = document.getElementById("promo");
const partido = document.getElementById("partido");
const final = document.getElementById("final");


// Botones
const btnInicio = document.getElementById("btnInicio");
const btnCulpa1 = document.getElementById("btnCulpa1");
const btnCulpa2 = document.getElementById("btnCulpa2");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnNivel2 = document.getElementById("btnNivel2");
const btnEsteAnio = document.getElementById("btnEsteAnio");
const btnVerDibujo = document.getElementById("btnVerDibujo");
const btnPromo = document.getElementById("btnPromo");
const btnPartido = document.getElementById("btnPartido");
const btnFinal = document.getElementById("btnFinal");

// Respuestas
const respuesta1 = document.getElementById("respuesta1");
const respuesta2 = document.getElementById("respuesta2");
const textoNivel1 = document.getElementById("textoNivel1");

// Mensajes de carga
const mensajes = [
    "Ya casi mujerrr...",
    "Buscando destinataria...",
    "Destinataria encontrada 💙",
    "Preparando una pequeña sorpresa creo..."
];

let indice = 0;

// ===========================
// ESCRIBIR TEXTO DE CARGA
// ===========================

function escribirTexto(texto, callback) {

    loadingText.textContent = "";
    let i = 0;

    function escribir() {

        if (i < texto.length) {

            loadingText.textContent += texto.charAt(i);
            i++;

            setTimeout(escribir, 45);

        } else {

            setTimeout(callback, 900);

        }

    }

    escribir();

}

// ===========================
// TEXTO NIVEL 1
// ===========================

function escribirTextoNivel() {

    const texto = `Hay algo que siempre me da risa...

Nuestra increíble habilidad para discutir por cosas que no tienen absolutamente ningún sentido.

Y, de alguna forma, siempre terminan siendo conversaciones entretenidas. 😂`;

    textoNivel1.textContent = "";

    let i = 0;

    function escribir() {

        if (i < texto.length) {

            textoNivel1.textContent += texto.charAt(i);
            i++;

            setTimeout(escribir, 22);

        }

    }

    escribir();

}

// ===========================
// PANTALLA DE CARGA
// ===========================

function escribirMensajes() {

    escribirTexto(mensajes[indice], () => {

        indice++;

        if (indice < mensajes.length) {

            escribirMensajes();

        } else {

            mostrarPagina();

        }

    });

}

function mostrarPagina() {

    loadingScreen.style.transition = "opacity 1s";
    loadingScreen.style.opacity = "0";

    setTimeout(() => {

        loadingScreen.style.display = "none";
        app.classList.remove("hidden");

    }, 1000);

}

escribirMensajes();

// ===========================
// NIVEL 1
// ===========================

let botonesPresionados = 0;

btnInicio.addEventListener("click", () => {

    inicio.classList.add("fade-out");

    setTimeout(() => {

        inicio.classList.add("hidden");
        inicio.classList.remove("fade-out");

        nivel1.classList.remove("hidden");
        nivel1.classList.add("fade-in");

        escribirTextoNivel();

    }, 600);

});

btnCulpa1.addEventListener("click", () => {

    if (respuesta1.classList.contains("hidden")) {

        respuesta1.classList.remove("hidden");
        botonesPresionados++;
        revisar();

    }

});

btnCulpa2.addEventListener("click", () => {

    if (respuesta2.classList.contains("hidden")) {

        respuesta2.classList.remove("hidden");
        botonesPresionados++;
        revisar();

    }

});

function revisar() {

    if (botonesPresionados >= 2) {

        btnSiguiente.classList.remove("hidden");

    }

}

btnSiguiente.addEventListener("click", () => {

    nivel1.classList.add("fade-out");

    setTimeout(() => {

        nivel1.classList.add("hidden");
        nivel1.classList.remove("fade-out");

        nivel2.classList.remove("hidden");
        nivel2.classList.add("fade-in");

    }, 600);

});

btnNivel2.addEventListener("click", () => {

    nivel2.classList.add("fade-out");

    setTimeout(() => {

        nivel2.classList.add("hidden");
        nivel2.classList.remove("fade-out");

        esteAnio.classList.remove("hidden");
        esteAnio.classList.add("fade-in");

    }, 600);

});

btnEsteAnio.addEventListener("click", () => {

    esteAnio.classList.add("fade-out");

    setTimeout(() => {

        esteAnio.classList.add("hidden");
        esteAnio.classList.remove("fade-out");

        dibujo.classList.remove("hidden");
        dibujo.classList.add("fade-in");

    }, 600);

});

btnVerDibujo.addEventListener("click", () => {

    dibujo.classList.add("fade-out");

    setTimeout(() => {

        dibujo.classList.add("hidden");
        dibujo.classList.remove("fade-out");

        promo.classList.remove("hidden");
        promo.classList.add("fade-in");

    }, 600);

});

btnPromo.addEventListener("click", () => {

    promo.classList.add("fade-out");

    setTimeout(() => {

        promo.classList.add("hidden");
        promo.classList.remove("fade-out");

        partido.classList.remove("hidden");
        partido.classList.add("fade-in");

    }, 600);

});

btnPartido.addEventListener("click", () => {

    partido.classList.add("fade-out");

    setTimeout(() => {

        partido.classList.add("hidden");
        partido.classList.remove("fade-out");

        final.classList.remove("hidden");
        final.classList.add("fade-in");

    }, 600);

});

btnFinal.addEventListener("click", () => {

    alert("💙 Gracias por llegar hasta el final.");

});