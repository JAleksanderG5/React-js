// ASYNC & AWAIT

//import type { GiphyRandomResponse } from "../data/giphy.response";


const API_KEY = 'EOkVlTm41v1dJn3aFYvY4GQyrNGHH6RH';

const createImageInsideDOM = (url: string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.append(img);
}

const getRandomGitUrl = async (): Promise<string> => {
    // para que el await funcione tiene que estar dentro de una función asíncrona (async)
    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);
    
    const {data} = await response.json();

    return data.images.original.url;

}

//getRandomGitUrl().then((url) => createImageInsideDOM(url));
getRandomGitUrl().then(createImageInsideDOM);