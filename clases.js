class Persona {
    // atributos
    
    constructor (nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }

    // methods
    saludar = ()=> {
        console.log (`Hola soy ${this.nombre}`);
    }

    getEdad = () => {
        return this.edad;
    }
}

// creamos una instancia
const p1 = new Persona ("Mateo", 24);
const p2 = new Persona ("Agostina", 28)

p1.saludar();

console.log(`${p2.nombre} y ${p1.nombre} son pareja. ${p2.nombre} tiene ${p2.getEdad()} años y ${p1.nombre} tiene ${p1.getEdad()} años.`)

console.log(Persona);