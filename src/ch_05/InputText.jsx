import React, {useState} from "react";

function InputText() {
    const [num, setNum] = useState("");

    function handleOnChange(e) {
        console.log(e.target.value);
        if(isNaN(e.target.value) === false)
            setNum(e.target.value);
    }
    return (
        // <input value={text} onChange={handleOnChange} type="text" />
        <div>   
            
            <input value={num} onChange={handleOnChange} type="text" />
            <button onClick={()=>{setNum("")}}>초기화</button>
            <p>{num}</p>
        </div>
            
    );
}

export default InputText;