

import Viewer from "./Viewer";
import Controller from "./Controller";
import './App.css';
import {useState, useEffect} from "react";
import Even from "./Even"

export default function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");
    function handleSetCount(value) {
        if(count+value >= 0 && count + value <= 135) {
            setCount(count + value);
        }

    };
    function handleSetText(e) {
        setText(e.target.value);
    }
    useEffect(()=> {
        console.log("count 업데이트", count, text);
    }, [count,text]);

    return (
        <div className="App">
            <h1>Counter App</h1>
            <div>
                <input onChange={handleSetText} type="text"></input>
                <p>{text}</p>
            </div>
            <div>
                <Viewer count = {count}></Viewer>
                {count % 2 === 0 &&<Even/>}
            </div>
            <div>
                <Controller handleSetCount={handleSetCount} count={count}></Controller>
            </div>
        </div>
    );
}