// Base de datos de repaso A2 (Verbos separables: scheidbare werkwoorden)
// Enriquecida con pistas exploratorias y datos culturales desbloqueables.
const preguntas = [
    {
        oracion: "Ik ___ elke ochtend om zeven uur ___.",
        opciones: ["sta ... op", "opsta", "staat ... op"],
        correcta: "sta ... op",
        pista: "🔍 Pista: No hay verbo modal y es una oración principal en presente. El prefijo 'op-' viaja hasta el final mientras la raíz conjugada va con 'ik'.",
        explicacion: "'Opstaan' (levantarse) se separa en presente principal: 'ik sta' al inicio/segundo lugar y 'op' al final.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Madrugar alrededor de las 7:00 es muy habitual en los Países Bajos; muchas escuelas y oficinas abren temprano y la jornada laboral suele empezar entre las 8:00 y las 9:00."
    },
    {
        oracion: "Kun je de televisie even ___? Ik wil het nieuws horen.",
        opciones: ["aanzetten", "zet ... aan", "aanzet"],
        correcta: "aanzetten",
        pista: "🔍 Pista: La oración empieza con el verbo modal 'kun je' ('¿Puedes...?'). Cuando hay un verbo modal, ¿el verbo separable se parte o se queda en infinitivo?",
        explicacion: "Tras el verbo modal 'kun je', el verbo separable va en infinitivo sin separar: 'aanzetten' (encender).",
        datoCurioso: "🇳🇱 Curiosidad cultural: El noticiero principal de la televisión pública neerlandesa, el 'NOS Journaal' de las 20:00, es uno de los programas más vistos del país."
    },
    {
        oracion: "Wij ___ morgen onze vrienden ___ op het station.",
        opciones: ["halen ... op", "ophalen", "haalt ... op"],
        correcta: "halen ... op",
        pista: "🔍 Pista: Aunque dice 'morgen' (mañana), es una oración principal en presente con 'wij' (nosotros). Busca la forma de 'wij' y manda el prefijo al final.",
        explicacion: "'Ophalen' (recoger) se separa en presente con 'wij': 'wij halen ... op'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: La red ferroviaria de los Países Bajos (NS) es densa y muy usada; ir a buscar o despedir a alguien en la estación ('op het station') es una escena cotidiana."
    },
    {
        oracion: "Hij ___ altijd netjes zijn kamer ___.",
        opciones: ["ruimt ... op", "opruimt", "ruimen ... op"],
        correcta: "ruimt ... op",
        pista: "🔍 Pista: Fíjate en el sujeto 'hij' (él) en presente simple. El prefijo 'op-' se separa y va al final de la oración.",
        explicacion: "'Opruimen' (ordenar/recoger) se separa con 'hij': 'hij ruimt ... op'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: El orden y la limpieza ('netjes') en el hogar y en los espacios compartidos son valores culturales muy visibles en la vida diaria neerlandesa."
    },
    {
        oracion: "Zij wil vanavond vroeg ___.",
        opciones: ["slapen gaan", "uitgaan", "inchecken"],
        correcta: "uitgaan",
        pista: "🔍 Pista: Ya tienes el verbo modal 'wil' ('quiere'). Solo necesitas el infinitivo completo de un verbo separable que encaje con salir por la noche o hacer planes fuera.",
        explicacion: "'Uitgaan' (salir por ahí) queda unido en infinitivo después de 'wil'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: En neerlandés, 'uitgaan' puede significar tanto salir de fiesta o a tomar algo como salir a cenar o al cine fuera de casa."
    }
];

const STORAGE_KEY = "nl_game_thinking_progreso_v1";
const MISION_ID = 2;

// Variables de estado de la sesión actual
let indiceActual = 0;
let puntaje = 0;
let pistaUsadaEnPreguntaActual = false;
let pistasUsadasEnSesion = 0;
let curiosidadesDesbloqueadasEnSesion = 0;
let aciertosConPistaEnSesion = 0;

// Referencias a elementos del HTML
const textoProgreso = document.getElementById("progreso");
const estadoExploracionMision = document.getElementById("estado-exploracion-mision");
const textoOracion = document.getElementById("oracion");
const btnPista = document.getElementById("btn-pista");
const cajaPista = document.getElementById("caja-pista");
const contenedorOpciones = document.getElementById("opciones");
const textoFeedback = document.getElementById("feedback");
const tarjetaCuriosidad = document.getElementById("tarjeta-curiosidad");
const btnSiguiente = document.getElementById("btn-siguiente");

function actualizarIndicadorMision() {
    if (estadoExploracionMision) {
        estadoExploracionMision.textContent =
            `${pistasUsadasEnSesion} ${pistasUsadasEnSesion === 1 ? "pista" : "pistas"} · ` +
            `${curiosidadesDesbloqueadasEnSesion} ${curiosidadesDesbloqueadasEnSesion === 1 ? "curiosidad" : "curiosidades"}`;
    }
}

function guardarProgresoEnStorage(completado = false) {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const estadoGlobal = raw ? JSON.parse(raw) : { misiones: {} };
        estadoGlobal.misiones = estadoGlobal.misiones || {};

        const anterior = estadoGlobal.misiones[MISION_ID] || {};

        estadoGlobal.misiones[MISION_ID] = {
            aciertos: Math.max(anterior.aciertos || 0, puntaje),
            pistasUsadas: Math.max(anterior.pistasUsadas || 0, pistasUsadasEnSesion),
            curiosidadesDesbloqueadas: Math.max(anterior.curiosidadesDesbloqueadas || 0, curiosidadesDesbloqueadasEnSesion),
            aciertosConPista: Math.max(anterior.aciertosConPista || 0, aciertosConPistaEnSesion),
            completado: Boolean(anterior.completado || completado)
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(estadoGlobal));
    } catch (e) {
        // Ignorar si localStorage no está disponible
    }
}

// Función para cargar la pregunta actual en pantalla
function mostrarPregunta() {
    const actual = preguntas[indiceActual];
    pistaUsadaEnPreguntaActual = false;

    textoProgreso.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
    textoOracion.textContent = actual.oracion;
    textoFeedback.textContent = "";

    btnPista.disabled = false;
    btnPista.textContent = "🔍 Investigar pista";
    cajaPista.hidden = true;
    cajaPista.textContent = "";

    tarjetaCuriosidad.hidden = true;
    tarjetaCuriosidad.textContent = "";

    btnSiguiente.disabled = true;
    contenedorOpciones.innerHTML = "";

    actual.opciones.forEach(opcion => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = opcion;
        boton.classList.add("btn-opcion");
        boton.addEventListener("click", () => verificarRespuesta(boton, opcion));
        contenedorOpciones.appendChild(boton);
    });

    actualizarIndicadorMision();
}

// Revelar pista antes de responder para activar la curiosidad exploratoria
btnPista.addEventListener("click", () => {
    const actual = preguntas[indiceActual];

    if (!pistaUsadaEnPreguntaActual) {
        pistaUsadaEnPreguntaActual = true;
        pistasUsadasEnSesion++;
        guardarProgresoEnStorage(false);
        actualizarIndicadorMision();
    }

    cajaPista.textContent = actual.pista;
    cajaPista.hidden = false;
    btnPista.disabled = true;
    btnPista.textContent = "✓ Pista investigada";
});

// Función para comprobar la respuesta del usuario
function verificarRespuesta(botonSeleccionado, respuestaUsuario) {
    const actual = preguntas[indiceActual];
    const todosLosBotones = document.querySelectorAll(".btn-opcion");

    todosLosBotones.forEach(btn => btn.disabled = true);
    btnPista.disabled = true;

    if (respuestaUsuario === actual.correcta) {
        puntaje++;
        if (pistaUsadaEnPreguntaActual) {
            aciertosConPistaEnSesion++;
        }
        botonSeleccionado.classList.add("correcta");
        textoFeedback.textContent = pistaUsadaEnPreguntaActual
            ? `¡Correcto tras investigar! ${actual.explicacion}`
            : `¡Correcto! ${actual.explicacion}`;
    } else {
        botonSeleccionado.classList.add("incorrecta");
        textoFeedback.textContent = `Incorrecto. La respuesta es "${actual.correcta}". ${actual.explicacion}`;
    }

    curiosidadesDesbloqueadasEnSesion++;
    tarjetaCuriosidad.textContent = actual.datoCurioso;
    tarjetaCuriosidad.hidden = false;

    guardarProgresoEnStorage(false);
    actualizarIndicadorMision();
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
    guardarProgresoEnStorage(true);
    actualizarIndicadorMision();

    textoProgreso.textContent = "¡Repaso completado!";
    textoOracion.textContent = `Tu puntuación final es: ${puntaje} de ${preguntas.length}.`;
    contenedorOpciones.innerHTML = "";
    btnPista.hidden = true;
    cajaPista.hidden = true;

    const baseMensaje = puntaje >= 4
        ? "¡Muy bien! Tienes muy claro cuándo separar el prefijo."
        : "Buen repaso. Fíjate bien en si hay verbo modal o si es oración principal en presente.";

    textoFeedback.textContent =
        `${baseMensaje} Evidencia de curiosidad: consultaste ${pistasUsadasEnSesion} pistas, ` +
        `lograste ${aciertosConPistaEnSesion} aciertos tras investigar y desbloqueaste ${curiosidadesDesbloqueadasEnSesion} datos culturales.`;

    tarjetaCuriosidad.textContent =
        "🧭 Siguiente paso: Regresa al inicio para ver tu avance global y descifra el código del pasado en la Misión 3.";
    tarjetaCuriosidad.hidden = false;

    btnSiguiente.textContent = "Reiniciar misión";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar al cargar la página
mostrarPregunta();