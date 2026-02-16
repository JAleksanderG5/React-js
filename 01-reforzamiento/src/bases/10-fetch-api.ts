// FETCH API

// como se va a usar como un tipo de dato, se coloca el type, y se pone afuera o bien al inicio cuando se van a traer más tipos de datos
import type { GiphyRandomResponse } from "../data/giphy.response";


const API_KEY = 'EOkVlTm41v1dJn3aFYvY4GQyrNGHH6RH';

// fetch no permite identificar tipos de datos genéricos 
const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);

const createImageInsideDOM = (url: string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.append(img);
}

myRequest
.then((response) => response.json())   // cuando en un then se regresa otra pomesa (=> response.json), se conoce como promesas en cadenas
    // primera forma, pero no es la más correcta
    //response.json().then((data) => {
    //    console.log(data);        
    //})    
    //console.log(response); 
//.then((data) => console.log(data))
.then(({data}: GiphyRandomResponse) => {    
    const imageUrl = data.images.original.url;
    //const imageUrl = data.data.images.original.url;
    //console.log(imageUrl);
    createImageInsideDOM(imageUrl);
})
.catch(err => {
    console.error(err);    
})


// tipo de dato ANY -> no tiene la menor idea qué tipo dato es pero confió en ti xd