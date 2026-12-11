// Base de datos de preguntas B1 (Orden del verbo con conjunciones subordinantes)
// Enriquecida con pistas de exploración (curiosidad previa) y datos culturales desbloqueables.
const preguntas = [
    {
        oracion: "Ik blijf vandaag thuis, omdat ik me niet zo lekker ___.",
        opciones: ["voel", "voelen", "heb gevoeld"],
        correcta: "voel",
        pista: "🔍 Pista: La conjunción 'omdat' (porque) abre una cláusula subordinada y empuja el verbo conjugado en presente hasta el final.",
        explicacion: "Con 'omdat', el verbo conjugado en presente ('voel') va al final de la oración.",
        datoCurioso: "🇳🇱 Curiosidad cultural: En neerlandés, 'lekker' no solo sirve para decir que la comida es rica; 'niet lekker voelen' es la forma cotidiana de decir que te sientes mal o indispuesto."
    },
    {
        oracion: "Hoewel het buiten hard ___, gaan we toch wandelen.",
        opciones: ["regent", "regenen", "is geregend"],
        correcta: "regent",
        pista: "🔍 Pista: Observa la cláusula que empieza con 'hoewel' (aunque). El sujeto es 'het' (tercera persona singular) y la acción ocurre ahora.",
        explicacion: "Después de 'hoewel' (aunque), el verbo conjugado ('regent') se coloca al final de la cláusula.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Los neerlandeses tienen un dicho famoso para este clima: 'Je bent niet van suiker' ('No estás hecho de azúcar'), recordando que un poco de lluvia no te va a derretir."
    },
    {
        oracion: "Bel me even op voordat je naar huis ___.",
        opciones: ["vertrekt", "vertrekken", "bent vertrokken"],
        correcta: "vertrekt",
        pista: "🔍 Pista: 'Voordat' (antes de que) manda el verbo conjugado al final. Fíjate en el pronombre 'je' para elegir la terminación correcta.",
        explicacion: "'Voordat' (antes de que) introduce una subordinada; 'vertrekt' cierra la frase.",
        datoCurioso: "🇳🇱 Curiosidad cultural: En los Países Bajos la puntualidad y avisar si cambias de plan son muy valoradas; un 'even' ('un momento/un toque') suaviza la petición para que suene amable y cercana."
    },
    {
        oracion: "Zij leest een boek terwijl haar man het eten ___.",
        opciones: ["kookt", "koken", "heeft gekookt"],
        correcta: "kookt",
        pista: "🔍 Pista: 'Terwijl' (mientras) indica dos acciones simultáneas. Busca el verbo conjugado en presente para 'haar man' (él) al final de la frase.",
        explicacion: "'Terwijl' (mientras) envía el verbo conjugado ('kookt') al final.",
        datoCurioso: "🇳🇱 Curiosidad cultural: A diferencia de muchos países de habla hispana donde la comida principal es al mediodía, en Países Bajos la comida caliente principal suele prepararse en la cena, alrededor de las 18:00."
    },
    {
        oracion: "We gaan naar het strand als het morgen mooi weer ___.",
        opciones: ["is", "zijn", "was"],
        correcta: "is",
        pista: "🔍 Pista: Aunque la frase habla de 'morgen' (mañana), en neerlandés se usa el presente de 'zijn' ('ser/estar') con 'het mooi weer' (singular).",
        explicacion: "Con 'als' (si / cuando), el verbo conjugado en singular ('is') va al final.",
        datoCurioso: "🇳🇱 Curiosidad cultural: Cuando hace sol o sopla brisa en la costa neerlandesa, es muy común hacer 'uitwaaien': caminar o andar en bici al aire libre para despejar la cabeza."
    }
];

const STORAGE_KEY = "nl_game_thinking_progreso_v1";
const MISION_ID = 1;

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

    // Crear un botón por cada opción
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

// Función para comprobar si el usuario acertó
function verificarRespuesta(botonSeleccionado, respuestaUsuario) {
    const actual = preguntas[indiceActual];
    const todosLosBotones = document.querySelectorAll(".btn-opcion");

    // Desactivar todos los botones y bloquear nueva pista en esta pregunta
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

    // Desbloquear dato cultural asociado a la oración para recompensar la curiosidad
    curiosidadesDesbloqueadasEnSesion++;
    tarjetaCuriosidad.textContent = actual.datoCurioso;
    tarjetaCuriosidad.hidden = false;

    guardarProgresoEnStorage(false);
    actualizarIndicadorMision();
    btnSiguiente.disabled = false;
}

// Evento para pasar a la siguiente pregunta o mostrar resultado final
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

    textoProgreso.textContent = "¡Misión completada!";
    textoOracion.textContent = `Tu puntuación final es: ${puntaje} de ${preguntas.length}.`;
    contenedorOpciones.innerHTML = "";
    btnPista.hidden = true;
    cajaPista.hidden = true;

    const baseMensaje = puntaje >= 4
        ? "¡Excelente dominio de la estructura B1!"
        : "Buen intento. Repasa el orden del verbo al final e inténtalo de nuevo.";

    textoFeedback.textContent =
        `${baseMensaje} Evidencia de curiosidad: consultaste ${pistasUsadasEnSesion} pistas, ` +
        `lograste ${aciertosConPistaEnSesion} aciertos tras investigar y desbloqueaste ${curiosidadesDesbloqueadasEnSesion} datos culturales.`;

    tarjetaCuriosidad.textContent =
        "🧭 Siguiente paso: Vuelve al inicio para ver cómo creció tu Medidor de Curiosidad vs. Dominio y abre la Misión 2.";
    tarjetaCuriosidad.hidden = false;

    btnSiguiente.textContent = "Reiniciar misión";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar el ejercicio al cargar la página
mostrarPregunta();