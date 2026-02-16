

// usualmente son datos que tienen algo en común 

//const myArray = [1,2,3,'4',5];

const myArray:number[] = [1,2,3,4,5];
// si se necesita que el arreglo también pueda tener string, sería así
//const myArray:(number | string)[] = [1,2,3,4,5,6];
//myArray.push('Hola mundo');


//myArray.push(10);
//myArray.push(11);
//
//console.log(myArray);
//
//for (const myNumber of myArray){
//    console.log(myNumber + 10);    
//}

const myArray2 = [...myArray];
// lo mejor y más recomendado es hacer el structuredClone
//const myArray2 = structuredClone[...myArray];

myArray2.push(7);

console.log({myArray, myArray2});

// LA MANERA RECOMENDABLE, es que TS no infiera el tipo de dato que estamos trabajando
// LO RECOMENDABLE ES DECLARAR EL TIPO DE DATO A ALMACENAR