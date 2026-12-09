// Base de datos de repaso A2 (Pretérito imperfecto / OVT: regulares e irregulares)
const preguntas = [
    {
        oracion: "Vroeger ___ ik elke zaterdag op de markt.",
        opciones: ["werkte", "werkde", "werkten"],
        correcta: "werkte",
        explicacion: "La raíz de 'werken' es 'werk' ('k' está en 't kofschip'), por lo que en singular lleva '-te': 'werkte'."
    },
    {
        oracion: "Gisteren ___ wij heel veel regen onderweg naar huis.",
        opciones: ["hadden", "had", "hebben"],
        correcta: "hadden",
        explicacion: "'Hebben' es irregular en OVT; con 'wij' (plural) corresponde 'hadden'."
    },
    {
        oracion: "Hij ___ gisterenavond laat thuis omdat de trein vertraging had.",
        opciones: ["kwam", "komde", "kwamen"],
        correcta: "kwam",
        explicacion: "'Komen' es irregular en pasado: para 'hij' (singular) la forma es 'kwam'."
    },
    {
        oracion: "Toen ik jong was, ___ we vaak in het park.",
        opciones: ["speelden", "speelten", "speelde"],
        correcta: "speelden",
        explicacion: "La raíz de 'spelen' es 'speel' ('l' no está en 't kofschip'), y con 'we' (plural) lleva '-den': 'speelden'."
    },
    {
        oracion: "Zij ___ vroeger in Utrecht, maar nu woont ze in Amsterdam.",
        opciones: ["woonde", "woonte", "woonden"],
        correcta: "woonde",
        explicacion: "La raíz de 'wonen' es 'woon' ('n' no está en 't kofschip'), y en singular con 'zij' lleva '-de': 'woonde'."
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
        ? "¡Muy bien! Tienes muy afianzado el pasado imperfecto (OVT)."
        : "Buen intento. Revisa las terminaciones -te/-de y -ten/-den según la persona y la raíz.";

    btnSiguiente.textContent = "Reiniciar";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar al cargar la página
mostrarPregunta();