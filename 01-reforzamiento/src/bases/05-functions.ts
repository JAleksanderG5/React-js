

// se tienen 2 maneras de definir funciones
// funcion de esta manera, js infiere que el ruturn es un string
// allí no se hace realmente uso del tipado de datos
//               function greet(name: string){
// el segundo :string, se usa para identificar el tipo de dato de retorno
function greet(name: string):string{
    
    return `Hola ${name}`;
}

// segunda opción, función de flecha
// función flecha original
const greet2 = (name: string): string => {
    return `Hola ${name}`;
} 

// función flecha simplificada

const greet3 = (name: string): string => `Hola ${name}`;

// a pesar de que acá tira un error si deja cambiarlo porque es una función, caso contrario con greet2, no deja porque esa es una constante
   //greet = function(){
   //    return 'Hola Pedro';
   //}


const message = greet('Goku');
//const message = greet(123);
const message2 = greet2('Vegeta');
const message3 = greet3('simplificada');

console.log(message, message2, message3);


    //function getUser(){
    //    
    //    return{
    //        uid: 'ABC-123',
    //        username: 'El_Papi123'
    //    }
    //}

// cuando se tiene una función de flecha que tiene un único retorno, se puede simplificar de una forma

    //const user2 = () => {
    //    return{
    //        uid: 'ZXY-987',
    //        username: 'El_Papi987'
    //    }
    //}

// simplicación de función flecha cuando no tiene parámetro de entrada y su retorno es un objeto

    const user2 = () => ({
        uid: 'ZXY-987',
        username: 'El_papi987'
    })

// se puede mejorar creando una interfaz, tomando la primera función

interface User {
    uid: string;
    username: string;
}

function getUser(): User{
    return{
        uid: 'JKL-456',
        username: 'El_Papi23',        
    }
}

const user = getUser();
console.log(user, user2());

// LA INTERFAZ lo que ayuda es en decirle a TS que cierta función, objeto luce como "lo que se definió en la interfaz", ES SIMILAR A UNA CLASE PERO NO ES LO MISMO

// EJEMPLO USO DE FUNCIÓN DE FLECHA -> EN LOS CALLBACKs

const myNumber: number[] = [1,2,3,4,5];

    //myNumber.forEach( function(value){
    //    console.log({value});
    //});

    // CALLBACK -> es una función común y corriente, pero función anónima que regularmente se pasa como un argumento a un método

myNumber.forEach((value) => {
    console.log({value});
});

//myNumbers.forEach(console.log);