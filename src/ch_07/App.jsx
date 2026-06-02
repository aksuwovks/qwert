import {useState} from "react";
import Timer from './Timer';

export default function App() {
    const [toggle, setToggle] = useState(false);

    function handleOnClick() {
        setToggle(!toggle);
        console.log(toggle);
    }
    return (
        <div>
            
            <button onClick={handleOnClick}>{toggle ? "타이머 종료" : "타이머 시작"}</button>
            <h2>Timer</h2>
            {toggle && <Timer/>}

            <br/>
        </div>
    )
}