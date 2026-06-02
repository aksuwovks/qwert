
import { useEffect, useState, useRef } from "react";


export default function Timer() {
    
    const [time, setTime] = useState(0);
    const ref = useRef(0);

    useEffect(()=> {
        console.log("Timer Mount");

        const timerId = setInterval(() => {
            ref.current += 1;
            setTime(ref.current);
            //setTime((prevTime)=>prevTime+1);
        }, 1000);

        return()=>{
            clearInterval(timerId);
        }
    }, []);

    return(
        <div>{time}초</div>
    );
}