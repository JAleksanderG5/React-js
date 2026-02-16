// INTERFACES Y NUMERACIONES 

// encabezado normal de una interfaz
//interface Hero {

// para exportar la interfaz también a otro archivo
export interface Hero {
    id: number;
    name: string;
    //owner: string;
    owner: Owner; 
}

//esta es una opción para trabajar estos escenarios
//type Owner = 'DC' | 'Marvel';

//Enumeraciones, parecieran objetos literales
export enum Owner {
    DC     = 'DC', //0 // 'DC'  -> añadiendo acá los valores a las props entonces si se envía ese valor 
    Marvel = 'Marvel', //1 //  'Marvel'
}

// esta es la forma original, pero para la siguiente clase se necesita exportar este array
//const heroes : Hero[] = [
export const heroes : Hero[] = [
{
    id: 1,
    name: 'Batman',
    //owner: 'DC', -> de esta manera da error, porque lo que guarda la enumeración es justamente números
    
    //owner: 0, -> eso si está bien pero el problema es que no es fácil de entender
    
    owner: Owner.DC, // acá está bien, sin embargo al momento de que se esté trabajando una API lo que enviaría es la numeración
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owner.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owner.DC,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owner.DC,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owner.Marvel,
  },
  {
    id: 6,
    name: 'Green Lantern',
    owner: Owner.DC,
  },
];

//console.log(heroes);

// De esta manera se puede tener enumeraciones, interfaces y tipos. Los 3 son estructuras de datos que sirven para poner restricciones

// Las interfaces no generan un peso adicional en JS, pero las enumeraciones si lo hacen dado a que en la transpilación se generan obejetos literales de JS