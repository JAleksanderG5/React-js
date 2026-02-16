

const characterNames = ['Goku','Vegeta','Trunks'];

const [,,p3] = characterNames;

console.log({p3});


const returnsArrayFn = () => {
    return ['ABC', 123] as const;
}

// cuando ya sabemos de que siempre la primera posición es string y la segunda es un number, se puede agregar al final un as const;

const [letters, numbers] = returnsArrayFn();

console.log(letters + 100);

// allí se sabe que si es string lo que hará será concatenar y si es number lo sumará

console.log(letters, numbers);


 // TAREA
/*
const useState = (nombre: string) => {
   return [nombre, fn(nombre) ] as const;
}

const fn = (name: string) => {
   console.log(name);      
}

const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta');
 */
 
 // SOLUCIÓN

const useState2 = (nombre2: string) => {
    return[
        nombre2, 
        (newValue: string) => {
            console.log(newValue);        
        },
    ] as const;
 };

const [name2, setName2] = useState2('Goku2');
console.log(name2);
setName2('Vegeta2');