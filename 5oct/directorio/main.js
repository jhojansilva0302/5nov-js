// main.js
const readline = require("readline");
const personas = require("./data.js");
const { guardar, leer, crear, editar, eliminar } = require("./agenda.js");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n=== AGENDA DE CONTACTOS ===");
console.log("1. Crear contacto");
console.log("2. Leer agenda");
console.log("3. Editar contacto");
console.log("4. Eliminar contacto");
console.log("5. Salir");

rl.question("Elige una opción: ", (opcion) => {
  switch (opcion) {
    case "1":
      rl.question("Cédula: ", (cedula) => {
        rl.question("Nombre: ", (nombre) => {
          rl.question("Teléfono: ", (telefono) => {
            rl.question("Correo: ", (correo) => {
              crear(personas, cedula, nombre, telefono, correo);
              console.log("Contacto creado");
              rl.close();
            });
          });
        });
      });
      break;
    case "2":
      leer();
      rl.close();
      break;
    case "3":
      rl.question("Cédula del contacto a editar: ", (cedula) => {
        rl.question("Nuevo nombre: ", (nombre) => {
          rl.question("Nuevo teléfono: ", (telefono) => {
            rl.question("Nuevo correo: ", (correo) => {
              editar(personas, cedula, nombre, telefono, correo);
              console.log("Contacto editado");
              rl.close();
            });
          });
        });
      });
      break;
    case "4":
      rl.question("Cédula del contacto a eliminar: ", (cedula) => {
        eliminar(personas, cedula);
        console.log("Contacto eliminado");
        rl.close();
      });
      break;
    default:
      rl.close();
      break;
  }
});
