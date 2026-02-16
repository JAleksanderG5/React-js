// esto es un componente

import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart{
    productNameCart: string;
    quantity: number;
}

const itemsInCart: ItemInCart[] = [
    { productNameCart: 'Nintendo Switch 2', quantity: 1 },
    { productNameCart: 'Pro Controller', quantity: 2 },
    { productNameCart: 'Super Smash', quantity: 5 }
]

export function FirstStepsApp(){
    return(
    <>
        <h1>Carrito de compras</h1>
        {/* <p>Esto es un párrafo !!</p>

        <button>Click me</button>

        <div>
          <h2>Hola dentro de un div</h2>
        </div>   */}


            {/* esto que se ve como atributos html, son en realidad properties */}
        {/* <ItemCounter productName="Nintendo Switch 2" quantity={3}/>
        <ItemCounter productName="Pro Controller"    quantity={6}/>
        <ItemCounter productName="Super Smash"       quantity={9}/> */}
        
        {
            // map -> ayuda a hacer iteraciones basados en arreglos
            itemsInCart.map(({ productNameCart, quantity }) => (
                <ItemCounter productName={productNameCart} quantity={quantity}/>                
            ))
        }
        
    </>
    )
}
