import { useRef, useState } from "react";
import './style.css';

export default function SearchUseref() {

    const refInput = useRef(null);
    const [text, setText] = useState("");

    function handleOnChange(e) {
        setText(e.target.value);
    }
    function handleOnClick() {
        if(text.length < 5) {
            refInput.current.focus()
        }
        else {
            setText("");
            
        }
    }
    return (
        <div>
            <input value = {text} ref = {refInput}   onChange = {handleOnChange}/>
            <button onClick = {handleOnClick}>작성완료</button>
        </div>
    );
}