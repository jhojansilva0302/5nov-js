class Persona { 
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }

    cumpliredad() {
        this.edad++;
        return this.edad;
    }
}

const persona1 = new Persona("José", 28);

console.log(persona1.saludar());
console.log(` ${persona1.cumpliredad()}`);
