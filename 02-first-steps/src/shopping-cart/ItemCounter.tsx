import { useState } from "react";


// import './ItemCounter.css'
import styles from './ItemCounter.module.css';

interface Props {
    productName: string;
    // si únicamente quiero recibir un valor como parámetro, entonces puedo hacerlo de esta manera
    quantity?: number;
    // pero también existe otra manera que sería agregando undefined, pero de igual manera se tendría siempre que mandar desde el origen
    // quantity: number | undefined;
}

export const ItemCounter = ({productName, quantity = 1}: Props) => {

    // los hooks van antes de cualquier cosa

    const [count, setCount] = useState(quantity) // el 10 solo es utilizado una úncia vez en la inicialización del componente

    const handleAdd = () => {
        // console.log(`Click ${ productName }`);
        setCount(count+1);
    }
    const handleSubtract = () => {  
        if (count === 1) return      
        setCount(count-1);
    }

  return (
    //   <section className="item-row" 
    <section className={styles.itemRow}
        // style={{
        //     display: 'flex',
        //     alignItems: 'center',
        //     gap: 10,
        //     marginTop: 10
        // }}
    >
        <span className={ styles['item-text']}        
            style={{                               
                color: count === 1 ? 'red' : 'black'
            }}
        >
            {productName}</span>
        <button onClick={handleAdd}>+1</button>        
        {/* <button
            onClick={() => {                            
                handleClick()
            }}
        >+1</button> */}
        <span>{count}</span>
        <button onClick={handleSubtract}>-1</button>
    </section>
  )
}

