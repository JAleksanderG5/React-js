// IMPORTACIONES Y EXPORTACIONES

// importación únicamente del array
//import { heroes } from "./data/heroes.data"

// importación del array y la interfaz 
import { heroes, type Hero, Owner } from "../data/heroes.data"

// Ingresar al archivo heroes.data.ts y que busque por ID, si lo encuentra entonces que retorne el nombre del héroe

//const getHeroById = () => {
// al momento de djearlo así, TS interpreta que el retorno es un void, se puede tomar la interfaz del otro archivo, pero hay que importarlo antes

const getHeroById = (id: number): Hero | undefined => {
    
    const hero = heroes.find((item) => {
        return item.id === id;
    });

    //if(!hero){
    //    throw new Error(`No existe un héroe con el id ${ id }`);
    //}

    return hero;
};

console.log(getHeroById(2)); 

//Tarea
/** 
* getHeroesByOwner => Hero[]
* Filtra héroes por su propietario
* @param Owner - El propietario por el cual filtrar (DC o Marvel), usar la enumeración Owner
* @returns Array de héroes pertenecientes al propietario en específico
* retornar desde main
**/

//const getHeroesByOwner = () => {
//    const owner = heroes.forEach((value) => {
//        return console.log({value});
//    })
//
//    return owner;
//};

export const getHeroesByOwner = (owner: Owner) => {
    const heroesByOwner = heroes.filter(
        itemHero => itemHero.owner === owner
    );

    return heroesByOwner;
};


