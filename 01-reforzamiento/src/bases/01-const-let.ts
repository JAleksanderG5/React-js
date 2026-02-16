// ts -> va a intentar hacer lo mejor posible por inferir en los tipos de datos es decir, que va a intentar a que las variables sean de algún tipo de dato al poner el cursor en firstName aparece que es de tipo Jorge, porque no como es una constante, no cambia de valor, ts no se toma la molestia de decir que es string el cursor encima de lastName, ahora si dice que es de tipo String, ya no es de tipo Garcia, porque puede cambiar valor en cualquir momento

const firstName = 'Jorge';
let lastName = 'Garcia';

//console.log(firstName, lastName);

let diceNumber = 5;
diceNumber = 3;

const containsLetterG = lastName.includes('G');

console.log({containsLetterG, diceNumber, firstName, lastName});

