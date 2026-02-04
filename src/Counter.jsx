/*import { useState } from 'react';
import Home from './home';

function Counter() {
    const [count, setCount] = useState(0);
    //const [show, setShow] = useState(false);


    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        setCount(count - 1);
    }
    // function showFun() {
    //     setShow(!show)
    // }

    return (
        <div>
            <div>
                <h3>Count: {count}</h3>
                <button onClick={increment}>Increment</button>

                <div style={{ marginTop: '20px' }}>
                    <button onClick={decrement} >Decrement</button>
                </div>



                <Home />
            </div>
        </div>


    );
}

export default Counter;