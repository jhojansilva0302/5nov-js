// agenda.js
const fs = require("fs");
const ARCHIVO = "directorio.txt";

function guardar(personas) {
  let texto = "========================================\n";
  texto += "         DIRECTORIO DE CONTACTOS\n";
  texto += "========================================\n\n";

  for (let i = 0; i < personas.length; i++) {
    let [cedula, nombre, telefono, correo] = personas[i];
    texto += `Cédula: ${cedula}\nNombre: ${nombre}\nTeléfono: ${telefono}\nCorreo: ${correo}\n`;
    texto += "----------------------------------------\n";
  }

  texto += "\nFecha de creación: " + new Date().toLocaleString() + "\n";
  texto += "========================================\n";

  fs.writeFileSync(ARCHIVO, texto);
}

function leer() {
  if (!fs.existsSync(ARCHIVO)) return console.log("No existe el archivo.");
  console.log(fs.readFileSync(ARCHIVO, "utf8"));
}

function crear(personas, cedula, nombre, telefono, correo) {
  personas.push([cedula, nombre, telefono, correo]);
  guardar(personas);
}

function editar(personas, cedula, nuevoNombre, nuevoTelefono, nuevoCorreo) {
  const i = personas.findIndex(p => p[0] === cedula);
  if (i === -1) return console.log("No encontrado");
  personas[i] = [cedula, nuevoNombre, nuevoTelefono, nuevoCorreo];
  guardar(personas);
}

function eliminar(personas, cedula) {
  const filtradas = personas.filter(p => p[0] !== cedula);
  guardar(filtradas);
}

module.exports = { guardar, leer, crear, editar, eliminar };
