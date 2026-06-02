import { useEffect, useRef, useState } from "react";

export default function App() {
    const [input, setInput] = useState("");
    const [missions, setMissions] =useState([]);
    const inputRef = useRef(null);
    const idRef = useRef(1);
    
    useEffect(()=> {
        inputRef.current.focus();
    },[]);
    useEffect(()=>{
        if(missions.filter((m)=>!m.done).length === 0) 
            document.title = "오늘 미션 완료!";
        else 
            document.title = `남은 미션 ${missions.filter((m)=>!m.done).length}개`;
    }, [missions]);
    function onChangeInput(e) {
        setInput(e.target.value);
    }
    function add() {
        if(input !=="") {
            const newItem = {
                id: idRef.current,
                mission: input,
                done: false
            }
            setMissions([newItem, ...missions]);
            idRef.current += 1;
            setInput("");
            inputRef.current.focus();
        }
    }
    function handleToggle(id) {
        setMissions(
            missions.map((m) => 
                m.id === id ? { ...m, done: !m.done } : m
            )
        );
    }
    function deleteMission() { setMissions(missions.filter((m)=> !m.done)); }
    return(
        <div>
            <h2>오늘의 미션 정복 앱</h2>
            <p>컴퓨터공학 5763558 이태화</p>
            <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={onChangeInput}
                placeholder="오늘의 미션 입력"/>
            <button onClick={add}>추가</button>
            <p>전체 미션 수: {missions.length} </p>
            <p>완료한 미션 수: {missions.filter((m) => m.done).length}</p>
            <p>정복률: { missions.filter((m) => m.done).length / missions.length * 100}%</p>
            <h2>미션 목록</h2>
            <div>
                {missions.map((m)=>(
                        <div>
                            ●
                            <input
                                checked={m.done}
                                onChange={() => handleToggle(m.id)}
                                type="checkbox" />
                            {m.done ? (<del>{m.mission}</del>) : (<span>{m.mission}</span>)}
                        </div>
                ))}
            </div>
            <button onClick={deleteMission}>완료한 미션 삭제</button>
        </div>
    );
}