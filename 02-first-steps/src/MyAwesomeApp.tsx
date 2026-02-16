// export function MyAwesomeApp(){
    // return(
    //     <>
    //         <h1>Jorge</h1>
    //         <h3>Garcia</h3>
    //     </>
    // )
// }

// se implementa la importación
import type { CSSProperties } from "react";


const firstName = 'Alexander';
const lastName = 'Morales'

const favoritesGames = ['Fortnite','Smash','Metal Gear'];
const isActive = false;

const address = {
    zipCode: 'ABC-123',
    country: 'Canadá'
}

// si se deja de esta manera, no se tiene la ayuda de intellicense para autocompletar las propiedades CSS, entonces se puede hacer esto
const myStyles: CSSProperties = {
// const myStyles = {    
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 10,               
}

// también se puede usar función de flecha
export const MyAwesomeApp = () => {    
    return(
        <>
            <h1>{firstName}</h1>
            <h3>{lastName}</h3>
            {/* lo que se coloque dentro de las llaves, son expresiones válidas de JS */}
            <p>{favoritesGames.join(', ')}</p>
            <p>{2 + 2}</p>
            {/* los valores booleanos no generan nada de código interno en React */}
            <h1>{isActive ? 'Activo' : 'No activo'}</h1>


            <p
                // esta es una forma de hacerlo
                // style={{
                //     backgroundColor: '#fafafa',
                //     borderRadius: 10,
                //     padding: 10
                // }}
                style={myStyles}
            >
                {/* {address} solo así no funciona */}
                {/* lo que hace es transformar a un array todo ese objeto */}
                {JSON.stringify(address)}
            </p>
        </>
    );        
};