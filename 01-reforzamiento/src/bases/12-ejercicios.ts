/* Ejercicio 1 - Object Literal + Interfaces + Clone
- Crea una interfaz Car y una interfaz Engine.
- Luego crea un objeto tesla que implemente Car.
- Usa structuredClone para crear una copia llamada teslaClone y modifica algunas propiedades, incluyendo niveles anidados.
- Finalmente muestra ambos objetos comprobando que la copia no afecta al original.
*/


interface Car{
    modelo: string;
    serie: number;
    engine: Engine;
}

interface Engine{
    cilindraje: number;
    combustion: string;
}

const tesla: Car = {
    modelo: 'Troka',
    serie: 2,
    engine:{
        cilindraje: 4,
        combustion: 'Disel',
    },
};


//console.log(tesla);

const teslaClone = structuredClone(tesla);

teslaClone.modelo = 'Sedan';
teslaClone.serie = 4;
teslaClone.engine.cilindraje = 6;
teslaClone.engine.combustion = 'gasolina';

//console.log(teslaClone);

/* Ejercicio 2 - 
- Define un arreglo de objetos Product (usa una interfaz) con propiedades: id, name, price.
- Crea una función printProducts que reciba un arreglo de Product[] y utilice forEach para mostrar cada producto.
- Luego crea una copia del array con el operador spread y agrega un nuevo producto al final.*/

interface Product {
    id: number;
    name: string;
    price: number;
}

const producto1: Product = {
    id: 1,
    name: 'laptop',
    price: 10000
}

const producto2: Product = {
    id: 2,
    name: 'teclado',
    price: 1000
}

const producto3: Product = {
    id: 3,
    name: 'mouse',
    price: 500
}

const producto4: Product = {
    id: 4,
    name: 'monitor',
    price: 3000
}



const products: Product[] = [producto1,producto2,producto3];

const printProducts = (productos: Product[]):void => {
    productos.forEach((value) => {
        console.log(`ID: ${value.id} | ${value.name} - QTZ ${value.price}`);        
    })    
}

printProducts(products);

const productsClone = [...products, producto4]

printProducts(productsClone);


/* EJERCICIO 3 
Object-Desctructurin + Array-Destructuring

- Crea una función getMovie() que retorne un objeto con: title, year, genres (array de strings).
- Usa object destructuring para obtener title y year.
- Luego usa array destructuring para obtener el primer y el último género.
- Imprime todo.
*/


const genres: string[] = ['comedy','horror','educational','action'];

const getMovie = () =>  {
    const movie =  {
        title: 'grew up',
        year: 2010,
        genres
    }
   return movie;
   
}

// Recomendación de ChatGPT -> se están haciendo muchos llamados a la función
//const {title: movieTitle, year} = getMovie(); 
//const [firstGenre] = getMovie().genres;
//const [,,,lastGenre] = getMovie().genres;

// llamar solo una vez a al función
const movie = getMovie();

// hacer la desestructuración del objeto completo
const {title: movieTitle, year: movieYear, genres: movieGenres } = movie;

// hacer la desestructuración del array
const [firstGenre] = movieGenres;
const lastGenre = movieGenres[movieGenres.length - 1];

console.log({movieTitle, movieYear,firstGenre,lastGenre});

/* EJERCICIO 4
Import/Export + Filter

- Crea un archivo movies.data.ts con un arreglo de películas y una enumeración Category.
- Desde otro archivo, crea una función getMoviesByCategory(category: Category) que retorne solo las películas que correspondan a esa categoría.
- Exporta la función y pruébala desde un tercer archivo.
*/

import { Category, movies } from "../data/movies.data";

export const getMoviesByCategory = (category: Category) => {
    const movieByCategory = movies.filter(
        itemMovie => itemMovie.category === category
    );

    return movieByCategory;
} 

/* EJERCICIO 5
Promesas + async/await + fetch
Usando fetch y async/await:
- Crea una función getPokemon(id: number) que consulte la API pública de PokéAPI (https://pokeapi.co/api/v2/pokemon/{id}).
- Haz que la función retorne solo el nombre y el ID del Pokémon.
- Maneja errores con try/catch.
- Llama la función y muestra el resultado.
*/

// propuesta de solución

const getPokemon = (id: number) => {
    const myRequest = fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    
    myRequest
    .then((response) => response.json())
    .then((data) => console.log(data.id, data.name));    
    
}

getPokemon(20);

// Versión recomendada con promesas

const getPokemon2 = (id: number) => {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`) // caja de amazon
    .then((response) => response.json())                   // entrega lo que hay dentro de la caja
    .then((data) => ({                                     // obtiene el contenido de la caja 
        id: data.id,
        name: data.name
    }))
    .catch(err => {
        console.error('Error fetching Pokémon: ',err);        
    });
};

getPokemon2(20).then(console.log);

// Versión moderna usando async-await
const getPokemon3 = async (id: number) => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        return{
            id: data.id,
            name: data.name
        };
    } catch (error) {
        console.error('Error fetching Pokémon: ', error);
        return null;
    }
}

getPokemon3(60).then(console.log);