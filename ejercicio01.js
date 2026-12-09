// Base de datos de preguntas B1 (Orden del verbo con conjunciones)
const preguntas = [
    {
        oracion: "Ik blijf vandaag thuis, omdat ik me niet zo lekker ___.",
        opciones: ["voel", "voelen", "heb gevoeld"],
        correcta: "voel",
        explicacion: "Con 'omdat', el verbo conjugado en presente ('voel') va al final de la oración."
    },
    {
        oracion: "Hoewel het buiten hard ___, gaan we toch wandelen.",
        opciones: ["regent", "regenen", "is geregend"],
        correcta: "regent",
        explicacion: "Después de 'hoewel' (aunque), el verbo conjugado ('regent') se coloca al final de la cláusula."
    },
    {
        oracion: "Bel me even op voordat je naar huis ___.",
        opciones: ["vertrekt", "vertrekken", "bent vertrokken"],
        correcta: "vertrekt",
        explicacion: "'Voordat' (antes de que) introduce una subordinada; 'vertrekt' cierra la frase."
    },
    {
        oracion: "Zij leest een boek terwijl haar man het eten ___.",
        opciones: ["kookt", "koken", "heeft gekookt"],
        correcta: "kookt",
        explicacion: "'Terwijl' (mientras) envía el verbo conjugado ('kookt') al final."
    },
    {
        oracion: "We gaan naar het strand als het morgen mooi weer ___.",
        opciones: ["is", "zijn", "was"],
        correcta: "is",
        explicacion: "Con 'als' (si / cuando), el verbo conjugado en singular ('is') va al final."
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

    // Crear un botón por cada opción
    actual.opciones.forEach(opcion => {
        const boton = document.createElement("button");
        boton.textContent = opcion;
        boton.classList.add("btn-opcion");
        boton.addEventListener("click", () => verificarRespuesta(boton, opcion));
        contenedorOpciones.appendChild(boton);
    });
}

// Función para comprobar si el usuario acertó
function verificarRespuesta(botonSeleccionado, respuestaUsuario) {
    const actual = preguntas[indiceActual];
    const todosLosBotones = document.querySelectorAll(".btn-opcion");

    // Desactivar todos los botones para evitar múltiples clics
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
    textoProgreso.textContent = "¡Ejercicio completado!";
    textoOracion.textContent = `Tu puntuación final es: ${puntaje} de ${preguntas.length}.`;
    contenedorOpciones.innerHTML = "";
    textoFeedback.textContent = puntaje >= 4 
        ? "¡Excelente dominio de la estructura B1!" 
        : "Buen intento. Repasa el orden del verbo al final e inténtalo de nuevo.";
    
    btnSiguiente.textContent = "Reiniciar";
    btnSiguiente.onclick = () => location.reload();
}

// Iniciar el ejercicio al cargar la página
mostrarPregunta();