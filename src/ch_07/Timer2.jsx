import {useEffect, useState, useRef} from 'react';


export default function Timer2() {
    const [count, setCount] = useState(0);
    const ref = useRef(0);
    const record = useRef(0);

    useEffect(()=>{
        const timeId = setInterval(()=>{
            ref.current += 1;
            setCount(ref.current);
        }, 1000);

        return()=>{
            clearInterval(timeId);
        }
    },[]);

    useEffect(()=> {
        record.current = ref;
    },[count]);
    return(
        <div>
            {count}초
            {record}
        </div>
    )
}