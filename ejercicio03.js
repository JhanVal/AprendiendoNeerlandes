// Base de datos de repaso A2 (Pretérito imperfecto / OVT: regulares e irregulares)
// Enriquecida con pistas exploratorias y datos culturales desbloqueables.
const preguntas = [
    {
        oracion: "Vroeger ___ ik elke zaterdag op de markt.",
        opciones: ["werkte", "werkde", "werkten"],
        correcta: "werkte",
        pista: "🔍 Pista: Extrae la raíz de 'werken' ('werk'). Mira su última letra ('k'): ¿pertenece a las consonantes de 't kofschip? Y recuerda que el sujeto es 'ik' (singular).",
        explicacion: "La raíz de 'werken' es 'werk' ('k' está en 't kofschip'), por lo que en singular lleva '-te': 'werkte'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Los mercados semanales ('weekmarkten') en plazas de ciudades y pueblos neerlandeses son puntos de encuentro clásicos para comprar flores frescas, quesos, pan y bocadillos como el 'broodje haring'."
    },
    {
        oracion: "Gisteren ___ wij heel veel regen onderweg naar huis.",
        opciones: ["hadden", "had", "hebben"],
        correcta: "hadden",
        pista: "🔍 Pista: 'Hebben' ('tener') cambia de raíz en pasado (es irregular). Fíjate en el sujeto 'wij' (plural) para elegir entre singular y plural.",
        explicacion: "'Hebben' es irregular en OVT; con 'wij' (plural) corresponde 'hadden'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Con el clima cambiante de los Países Bajos, llevar chubasquero ('regenjas') o alforjas impermeables en la bicicleta es casi una segunda piel."
    },
    {
        oracion: "Hij ___ gisterenavond laat thuis omdat de trein vertraging had.",
        opciones: ["kwam", "komde", "kwamen"],
        correcta: "kwam",
        pista: "🔍 Pista: 'Komen' ('venir') es un verbo fuerte/irregular en pasado (no sigue '-te/-de'). Como el sujeto es 'hij' (singular), busca la forma singular.",
        explicacion: "'Komen' es irregular en pasado: para 'hij' (singular) la forma es 'kwam'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: La palabra 'vertraging' ('retraso') es muy familiar para quienes viajan en tren o metro; en el sistema ferroviario neerlandés los avisos de andén y ajustes de horario se comunican al instante."
    },
    {
        oracion: "Toen ik jong was, ___ we vaak in het park.",
        opciones: ["speelden", "speelten", "speelde"],
        correcta: "speelden",
        pista: "🔍 Pista: La raíz de 'spelen' ('jugar') es 'speel'. Comprueba si 'l' está en 't kofschip y fíjate en que el sujeto es 'we' (plural).",
        explicacion: "La raíz de 'spelen' es 'speel' ('l' no está en 't kofschip'), y con 'we' (plural) lleva '-den': 'speelden'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Los parques urbanos (como el Vondelpark en Ámsterdam o el Wilhelminapark en Utrecht) son espacios muy vivos donde conviven corredores, familias y grupos de amigos en cuanto sale el sol."
    },
    {
        oracion: "Zij ___ vroeger in Utrecht, maar nu woont ze in Amsterdam.",
        opciones: ["woonde", "woonte", "woonden"],
        correcta: "woonde",
        pista: "🔍 Pista: La raíz de 'wonen' ('vivir') es 'woon'. Revisa si la última letra ('n') está en 't kofschip y ten en cuenta que 'zij' aquí es singular ('ella').",
        explicacion: "La raíz de 'wonen' es 'woon' ('n' no está en 't kofschip'), y en singular con 'zij' lleva '-de': 'woonde'.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Utrecht y Ámsterdam están conectadas en tren en unos 25-30 minutos; Utrecht destaca por sus canales con muelles bajos ('werven') donde antes se cargaban mercancías directamente a las bodegas."
    }
];

const STORAGE_KEY = "nl_game_thinking_progreso_v1";
const MISION_ID = 3;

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
        ? "¡Muy bien! Tienes muy afianzado el pasado imperfecto (OVT)."
        : "Buen intento. Revisa las terminaciones -te/-de y -ten/-den según la persona y la raíz.";

    textoFeedback.textContent =
        `${baseMensaje} Evidencia de curiosidad: consultaste ${pistasUsadasEnSesion} pistas, ` +
        `lograste ${aciertosConPistaEnSesion} aciertos tras investigar y desbloqueaste ${curiosidadesDesbloqueadasEnSesion} datos culturales.`;

    tarjetaCuriosidad.textContent =
        "🏆 Ciclo completo: Vuelve al inicio para revisar el balance final entre tu Curiosidad y tu Dominio en las 3 misiones.";
    tarjetaCuriosidad.hidden = false;

    btnSiguiente.textContent = "Reiniciar misión";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar al cargar la página
mostrarPregunta();