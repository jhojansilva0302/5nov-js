function Persona(nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
}

Persona.prototype.saludar = function() {
    return `Hola soy ${this.nombre}, ${this.apellido}, ${this.edad}`;
};

const persona1 = new Persona("Jhojan", "Silva", 17);

console.log(persona1.saludar());
