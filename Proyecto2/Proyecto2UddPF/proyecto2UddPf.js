console.log("=== Crear tu propia encuesta (PF) ===");

// Crear una pregunta con sus 4 opciones
function crearPregunta(num) {
  let texto = prompt("Escribe la pregunta #" + num);
  let opciones = [];
  for (let j = 0; j < 4; j++) {
    let opcion = prompt("Escribe la opción #" + (j + 1) + " para la pregunta: " + texto);
    opciones.push(opcion);
  }
  return { texto: texto, opciones: opciones };
}

// Crear encuesta con 8 preguntas
function crearEncuesta() {
  let preguntas = [];
  for (let i = 0; i < 8; i++) {
    preguntas.push(crearPregunta(i + 1));
  }
  return preguntas;
}

// Responder encuesta
function responderEncuesta(preguntas) {
  let respuestas = [];
  for (let i = 0; i < preguntas.length; i++) {
    let mensaje = preguntas[i].texto + "\n";
    for (let j = 0; j < preguntas[i].opciones.length; j++) {
      mensaje += (j + 1) + ". " + preguntas[i].opciones[j] + "\n";
    }
    let respuesta = prompt(mensaje);
    let indice = parseInt(respuesta) - 1;
    if (indice >= 0 && indice < preguntas[i].opciones.length) {
      respuestas.push(preguntas[i].opciones[indice]);
    } else {
      respuestas.push("Respuesta no válida");
    }
  }
  return respuestas;
}

// Mostrar respuestas individuales
function mostrarRespuestas(preguntas, respuestasTotales) {
  for (let u = 0; u < respuestasTotales.length; u++) {
    console.log("=== Usuario " + (u + 1) + " ===");
    for (let i = 0; i < preguntas.length; i++) {
      console.log(preguntas[i].texto + ": " + respuestasTotales[u][i]);
    }
  }
}

// Mostrar estadísticas
function mostrarEstadisticas(preguntas, respuestasTotales) {
  console.log("=== Estadísticas ===");
  for (let i = 0; i < preguntas.length; i++) {
    console.log(preguntas[i].texto);
    let conteo = [0, 0, 0, 0];
    for (let u = 0; u < respuestasTotales.length; u++) {
      let respuesta = respuestasTotales[u][i];
      let idx = preguntas[i].opciones.indexOf(respuesta);
      if (idx !== -1) {
        conteo[idx]++;
      }
    }
    for (let j = 0; j < preguntas[i].opciones.length; j++) {
      console.log(preguntas[i].opciones[j] + ": " + conteo[j] + " votos");
    }
  }
}

// --- Programa principal ---
let preguntas = crearEncuesta();
let respuestasTotales = [];

let continuar = "si";
while (continuar.toLowerCase() === "si") {
  respuestasTotales.push(responderEncuesta(preguntas));
  continuar = prompt("¿Otro usuario quiere responder la encuesta? (si/no)");
}

mostrarRespuestas(preguntas, respuestasTotales);
mostrarEstadisticas(preguntas, respuestasTotales);
