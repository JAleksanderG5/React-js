

//const ironman = {
//    firstName: 'Tony',
//    lastName: 'Stark',
//    age: 45
//}

interface Person{
    firstName: string;
    lastName: string;
    age: number;
    // el signo de ?, puede ser opcional, sino lo tiene es obligatorio
    address: Address
};

interface Address{
    postalCode: string;
    city: string;
}

const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    //age: 45,
    age: 45,
    address:{
        //postalCode: 'ABC123',
        postalCode: 'ABC123',
        city: 'New York',
    },
};


console.log(ironman);



// const spiderman = ironman; // de esta manera no se crea otro objeto de tipo ironman, sino que los 2 objetos apuntan al mismo espacio en memoria
// const spiderman = {...ironman} // este solo funciona pero para el primer nivel de las propiedades del objeto
/*const spiderman = structuredClone(ironman);

spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.age = 22;
spiderman.address.city = 'San José';

console.log(ironman, spiderman);*/