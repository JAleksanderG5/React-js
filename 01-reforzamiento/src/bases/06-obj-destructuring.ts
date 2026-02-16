//  -------------------- DESESTRUCTURACIÓN DE OBJETOS -------------------- 
// en resumen es como desarmar un elemento y extraer sus properties

const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
}

const {name: ironmanName, age, key} = person;

// opción para cuando se tienen 2 variables con el mismo nombre
    //const {name: ironmanName, age, key} = person;
    //console.log({ironmanName, age, key});

//const name = person.name;
//const age = person.age;
//const key = person.key;

console.log({ironmanName, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
    //otra manera de hacerlo
    //rank: string | undefined;
}

const useContext = ({key, name, age, rank}:Hero) => {

//la desestructuración también se puede hacer aquí, pero cuando ya son muchas propiedades

    return{
        keyName: key,
        user: {
            //name: name,
            //age: age,
            //cuando se tiene una variable y se le quiere asignar como valor una propiedad con el mismo nombre, se puede escribir una sola vez
            name,
            age
        },
        rank: rank,
    }
}

const context = useContext(person);

const {
    keyName, 
    rank, 
    // se puede hacer de esta manera, pero es muy difícil de entender
    //user: {name}
    user,
} = useContext(person);

// lo mejor sería poner de una vez user y luego entonces hacer otra desestructuración

const {name} = user;

console.log(context);
console.log({keyName, rank, name})

// funciona, pero no es era la intención del ejercicio
//const {keyName, rank, user} = useContext(person);
//console.log({keyName, rank}, user.age, user.name)
