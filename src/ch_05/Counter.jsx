import React, {useState} from "react";
import Even from './Even';

function Counter(props) {
    const [count, setCount] = useState(0);
    function plus() {
        setCount(count + 1);
        console.log(count);
    }
    function minus() {
        setCount(count - 1);
        console.log(count);
    }
    function multiply() {
        setCount(count * 2);
        console.log(count);
    }
    function divide() {
        setCount(count/2);
        console.log(count);
    }
    return (
        <div>
            <p>현재 값: {count} </p>
            <Even num = {count}></Even>
            <p/>
            <button onClick ={plus}> + </button>
            <p/>
            <button onClick ={minus}> - </button>
            <p/>
            <button onClick = {multiply}> x2 </button>
            <p/>
            <button onCLick = {divide}> /2 </button>
            <p/>
        </div>
    );
}

export default Counter;