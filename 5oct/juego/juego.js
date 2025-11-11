
const datos = require("./datos");
const { Jugador, Jefe } = require("./personaje");

console.clear();
console.log("=======================================");
console.log(datos.saludo);
console.log("=======================================");
console.log(datos.mensaje);



function preguntar(pregunta, callback) {
  process.stdout.write(pregunta + " ");
  process.stdin.once("data", (data) => callback(data.toString().trim()));
}

function saludar() {
 
}

function saluda(nombre) {
  console.log("Hola " + nombre);
}


saludar();
saluda("");

preguntar("¿Cuál es tu nombre, aventurero?", (nombre) => {
  console.log(`\nBienvenido, ${nombre} `);

  console.log("\nClases disponibles:");
  datos.clases.forEach((c) => console.log(" - " + c));
  preguntar("Elige tu clase: ", (clase) => {
    console.log("\nOpciones de vestimenta:");
    datos.ropas.forEach((r) => console.log(" - " + r));
    preguntar("Elige tu vestimenta: ", (ropa) => {
      const jugador = new Jugador(nombre, clase, ropa);
      console.log(`\n${jugador.saludar()}`);

      const jefe = new Jefe("Dragón Oscuro", 25);
      console.log(`\n ¡Aparece el ${jefe.nombre}! ${jefe.rugir()}`);

      preguntar("\n¿Qué deseas hacer? (atacar / descansar / huir): ", (accion) => {
        if (accion === "atacar") {
          console.log(jugador.atacar());
          jefe.salud -= 30;
          console.log(` Has dañado al jefe. Salud restante del jefe: ${jefe.salud}`);
        } else if (accion === "descansar") {
          console.log(jugador.descansar());
        } else if (accion === "huir") {
          console.log(" Has escapado... pero el honor del guerrero queda en duda ");
        } else {
          console.log("No entendí tu acción ");
        }

        console.log("\n Fin del juego. ¡Gracias por jugar!");
        process.exit();
      });
    });
  });
});
