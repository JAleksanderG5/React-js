// PROMESAS
// Una promesa es un objeto que representa que algo va a llegar en el futuro: un dato, un error, una respuesta API, etc.
//const myPromise = new Promise<number>((resolve, reject) => {
const myPromise = new Promise<string>((reject) => {
    setTimeout(() => {
        //resolve(100);
        reject('Mi amigo se perdió')
    }, 2000); // 2 segundos
})

myPromise.then((myMoney) => {
    console.log(`Tengo mi dinero ${myMoney}`);
}).catch(reason => {
    console.log(reason);    
}).finally(() =>{
    console.log('Pues a seguir con mi vida');    
})