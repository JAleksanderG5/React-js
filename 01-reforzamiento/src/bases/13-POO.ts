//Actualmente TS pide que se inicialice la variable o que se ponga que es opcional -> nombre: string = ''

class Pelicula{
    nombre?: string;
    protagonistas?: string[]; // string[]=[]
    actores?: string[];

    //métodos
    proyectarEnCine(){
        console.log(`La película ${this.nombre} está siendo proyectada`); // como nombre está fuera del método se usa this        
    }

    constructor(nombre: string, protagonistas: string[], actores: string[]){
        this.nombre = nombre,
        this.protagonistas = protagonistas,
        this.actores = actores        
    };
}

const pelicula = new Pelicula('Barbie',['Barbie','Ken'],['Margot Robbie','Ryan Gosling']);

// Constructor es una función que sobreescribe los datos que están por defecto dentro de una clase, pero en una sola instancia

//pelicula.proyectarEnCine();

console.log(pelicula);
