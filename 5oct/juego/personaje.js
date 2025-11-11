
// personaje.js
class Jugador {
  constructor(nombre, clase, ropa) {
    this.nombre = nombre;
    this.clase = clase;
    this.ropa = ropa;
    this.salud = 100;
  }

  saludar() {
    return `Hola, soy ${this.nombre}, un ${this.clase} con ${this.ropa}.`;
  }

  atacar() {
    return `${this.nombre} ataca con poder `;
  }

  descansar() {
    this.salud += 10;
    if (this.salud > 100) this.salud = 100;
    return `${this.nombre} descansa y recupera salud  (${this.salud} HP)`;
  }
}

class Jefe {
  constructor(nombre, poder) {
    this.nombre = nombre;
    this.poder = poder;
    this.salud = 120;
  }

  rugir() {
    return `${this.nombre} ruge con furia `;
  }
}

module.exports = { Jugador, Jefe };
