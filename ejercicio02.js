// Base de datos de repaso A2 (Verbos separables: scheidbare werkwoorden)
const preguntas = [
    {
        oracion: "Ik ___ elke ochtend om zeven uur ___.",
        opciones: ["sta ... op", "opsta", "staat ... op"],
        correcta: "sta ... op",
        explicacion: "'Opstaan' (levantarse) se separa en presente principal: 'ik sta' al inicio/segundo lugar y 'op' al final."
    },
    {
        oracion: "Kun je de televisie even ___? Ik wil het nieuws horen.",
        opciones: ["aanzetten", "zet ... aan", "aanzet"],
        correcta: "aanzetten",
        explicacion: "Tras el verbo modal 'kun je', el verbo separable va en infinitivo sin separar: 'aanzetten' (encender)."
    },
    {
        oracion: "Wij ___ morgen onze vrienden ___ op het station.",
        opciones: ["halen ... op", "ophalen", "haalt ... op"],
        correcta: "halen ... op",
        explicacion: "'Ophalen' (recoger) se separa en presente con 'wij': 'wij halen ... op'."
    },
    {
        oracion: "Hij ___ altijd netjes zijn kamer ___.",
        opciones: ["ruimt ... op", "opruimt", "ruimen ... op"],
        correcta: "ruimt ... op",
        explicacion: "'Opruimen' (ordenar/recoger) se separa con 'hij': 'hij ruimt ... op'."
    },
    {
        oracion: "Zij wil vanavond vroeg ___.",
        opciones: ["slapen gaan", "uitgaan", "inchecken"],
        correcta: "uitgaan",
        explicacion: "'Uitgaan' (salir por ahí) queda unido en infinitivo después de 'wil'."
    }
];

// Variables de estado
let indiceActual = 0;
let puntaje = 0;

// Referencias a elementos del HTML
const textoProgreso = document.getElementById("progreso");
const textoOracion = document.getElementById("oracion");
const contenedorOpciones = document.getElementById("opciones");
const textoFeedback = document.getElementById("feedback");
const btnSiguiente = document.getElementById("btn-siguiente");

// Función para cargar la pregunta actual en pantalla
function mostrarPregunta() {
    const actual = preguntas[indiceActual];

    textoProgreso.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
    textoOracion.textContent = actual.oracion;
    textoFeedback.textContent = "";
    btnSiguiente.disabled = true;
    contenedorOpciones.innerHTML = "";

    actual.opciones.forEach(opcion => {
        const boton = document.createElement("button");
        boton.textContent = opcion;
        boton.classList.add("btn-opcion");
        boton.addEventListener("click", () => verificarRespuesta(boton, opcion));
        contenedorOpciones.appendChild(boton);
    });
}

// Función para comprobar la respuesta del usuario
function verificarRespuesta(botonSeleccionado, respuestaUsuario) {
    const actual = preguntas[indiceActual];
    const todosLosBotones = document.querySelectorAll(".btn-opcion");

    todosLosBotones.forEach(btn => btn.disabled = true);

    if (respuestaUsuario === actual.correcta) {
        puntaje++;
        botonSeleccionado.classList.add("correcta");
        textoFeedback.textContent = `¡Correcto! ${actual.explicacion}`;
    } else {
        botonSeleccionado.classList.add("incorrecta");
        textoFeedback.textContent = `Incorrecto. La respuesta es "${actual.correcta}". ${actual.explicacion}`;
    }

    btnSiguiente.disabled = false;
}

// Avanzar a la siguiente pregunta o mostrar resultado final
btnSiguiente.addEventListener("click", () => {
    indiceActual++;

    if (indiceActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultadoFinal();
    }
});

function mostrarResultadoFinal() {
    textoProgreso.textContent = "¡Repaso completado!";
    textoOracion.textContent = `Tu puntuación final es: ${puntaje} de ${preguntas.length}.`;
    contenedorOpciones.innerHTML = "";
    textoFeedback.textContent = puntaje >= 4
        ? "¡Muy bien! Tienes muy claro cuándo separar el prefijo."
        : "Buen repaso. Fíjate bien en si hay verbo modal o si es oración principal en presente.";

    btnSiguiente.textContent = "Reiniciar";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar al cargar la página
mostrarPregunta();