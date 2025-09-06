// Clase Pregunta
class Pregunta {
  constructor(texto, opciones) {
    this.texto = texto;        // El texto de la pregunta
    this.opciones = opciones;  // Las 4 opciones
    this.respuestas = [];      // Guardamos las respuestas de todos los usuarios
  }

  // Método para que un usuario responda esta pregunta
  responder() {
    let mensaje = this.texto + "\n";
    for (let i = 0; i < this.opciones.length; i++) {
      mensaje += (i + 1) + ". " + this.opciones[i] + "\n"; // Mostramos las opciones
    }

    let respuesta = prompt(mensaje);         // Usuario escribe número
    let indice = parseInt(respuesta) - 1;    // Convertimos a índice

    if (indice >= 0 && indice < this.opciones.length) {
      this.respuestas.push(this.opciones[indice]);
      return this.opciones[indice];          // Respuesta válida
    } else {
      this.respuestas.push("Respuesta no válida");
      return "Respuesta no válida";          // Si no es válida
    }
  }
}

// Clase Encuesta
class Encuesta {
  constructor() {
    this.preguntas = [];           // Aquí guardamos las preguntas
    this.respuestasUsuarios = [];  // Guardamos todas las respuestas de cada usuario
  }

  // Crear encuesta con 8 preguntas
  crear() {
    for (let i = 0; i < 8; i++) {
      let texto = prompt("Escribe la pregunta #" + (i + 1));
      let opciones = [];
      for (let j = 0; j < 4; j++) {
        let opcion = prompt("Escribe la opción #" + (j + 1) + " para la pregunta: " + texto);
        opciones.push(opcion);
      }
      let pregunta = new Pregunta(texto, opciones);
      this.preguntas.push(pregunta);
    }
    console.log("Encuesta creada con éxito");
  }

  // Un usuario responde toda la encuesta
  responderUsuario(numeroUsuario) {
    let respuestas = [];
    for (let i = 0; i < this.preguntas.length; i++) {
      let respuesta = this.preguntas[i].responder();
      respuestas.push(respuesta);
    }
    this.respuestasUsuarios.push({ usuario: "Usuario " + numeroUsuario, respuestas: respuestas });
  }

  // Mostrar respuestas individuales
  mostrarRespuestas() {
    for (let u = 0; u < this.respuestasUsuarios.length; u++) {
      console.log("=== " + this.respuestasUsuarios[u].usuario + " ===");
      for (let i = 0; i < this.preguntas.length; i++) {
        console.log(this.preguntas[i].texto + ": " + this.respuestasUsuarios[u].respuestas[i]);
      }
    }
  }

  // Mostrar estadísticas globales
  mostrarEstadisticas() {
    console.log("=== Estadísticas ===");
    for (let i = 0; i < this.preguntas.length; i++) {
      console.log(this.preguntas[i].texto);
      let conteo = [0, 0, 0, 0]; // contador de opciones
      for (let u = 0; u < this.respuestasUsuarios.length; u++) {
        let respuesta = this.respuestasUsuarios[u].respuestas[i];
        let idx = this.preguntas[i].opciones.indexOf(respuesta);
        if (idx !== -1) {
          conteo[idx]++;
        }
      }
      for (let j = 0; j < this.preguntas[i].opciones.length; j++) {
        console.log(this.preguntas[i].opciones[j] + ": " + conteo[j] + " votos");
      }
    }
  }
}

// --- Programa principal ---
let encuesta = new Encuesta();
encuesta.crear();

let continuar = "si";
let usuario = 1;

while (continuar.toLowerCase() === "si") {
  encuesta.responderUsuario(usuario);
  usuario++;
  continuar = prompt("¿Otro usuario quiere responder la encuesta? (si/no)");
}

encuesta.mostrarRespuestas();
encuesta.mostrarEstadisticas();
