import { useState, useRef } from "react";

export default function TodoEditor({onCreate}){
    const [content, setContent] = useState("");
    const refInput = useRef(null); // input 요소 지정

    function onChangeContent(e) {
        setContent(e.target.value);
    }
    function onSubmit(){
        if(content===""){
            refInput.current.focus()
        }
        onCreate(content);
        setContent("");
        console.log(content)
    }
    function activeEnter(e){
        if(e.key === "Enter"){
            onSubmit()
        }
    }

    return(
        <div className="TodoEditor">
            <h3>새로운 Todo 작성하기</h3>

            <div className="editor_wrapper">

                <input type="text" 
                value = {content}
                ref = {refInput} // ref 등록
                onChange={onChangeContent}
                onKeyDown={e=>{activeEnter(e)}}
                placeholder="새로운 Todo..." / >

                <button onClick={onSubmit}>추가</button>
            </div>
        </div>
    );
}