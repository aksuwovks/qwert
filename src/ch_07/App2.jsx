import {useState} from 'react';
import Timer2 from "./Timer2";

export default function App2() {
    const [showTime, setShowTime] = useState(false);
    
    function handleOnclick() {
        setShowTime(!showTime);
    }

    return(
        <div>
            <button onClick={handleOnclick}>타이머 시작</button>
            <h2>Timear</h2>
            {showTime && <Timer2/>}
        </div>
    )
}