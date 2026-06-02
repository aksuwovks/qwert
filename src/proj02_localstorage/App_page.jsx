import Home from "./Home";
import Todo from "./pages/Todo";
import {Routes, Route} from "react-router-dom"
import { useState,  useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3003/todos"

export default function App(){
    useEffect(()=> {
        const getTodos = async() => {
            const res = await axios.get(API_URL);
            setTodo(res.data);
        }
        getTodos();


        //const rawData = localStorage.getItem("todo");
        //if(!rawData) {
        //    return;
        //}
        //const localData = JSON.parse(rawData);
        //if(localData.length === 0 ) {
        //    return;
        //}
        //localData.sort((a,b) => Number(b.id) - Number(a.id));
        //idRef.current = localData[0].id +1;
       // setTodo(localData);
    }, []);
    const [todo, setTodo] = useState([]);
    //const idRef = useRef(0); // idRef.current = 3;

    // 1. Create
    const onCreate = async(content) =>{
        const newItem = {
            //id: idRef.current, //3
            isDone: false,
            content: content,
            createdDate: new Date().getTime()
        }
        const res = await axios.post(API_URL, newItem);

        const newTodo = [newItem, ...todo];
        setTodo(newTodo); // state에 저장
        //setTodo([res.data, ...todo]);

        //localStorage.setItem('todo', JSON.stringify(newTodo)) //storage 저장
        //idRef.current += 1; //4
    }
    // 2. Update
    const  onUpdate = async(targetId) => {
        const targetTodo = todo.find((item) => item.id === targetId);

        const res = await axios.patch(`${API_URL}/${targetId}`, {
            isDone: !targetTodo.isDone,
        });

        setTodo(
            todo.map((item) => item.id === targetId ? res.data : item)
        )
        //const newTodo = todo.map((item)=>(
        //    item.id === targetId
        //    ? {...item, isDone: !item.isDone}
        //    : item
        //))
        //setTodo(newTodo); // state에 저장
        //localStorage.setItem('todo', JSON.stringify(newTodo)) //storage 저장
    }
    // 3. Delete
    const onDelete = async(targetId) => {
        await axios.delete(`${API_URL}/${targetId}`);
        setTodo(todo.filter((item)=> item.id !== targetId));
    }
    //function onDelete(targetId){
    //    const newTodo = todo.filter((item)=>item.id !== targetId)
    //    setTodo(newTodo); // state에 저장
    //    localStorage.setItem('todo', JSON.stringify(newTodo)) //storage 저장
    //}

    return(
        <div>
            <Routes>
                <Route path="/" element={<Home todo={todo}
                onCreate={onCreate}
                onUpdate={onUpdate}
                onDelete={onDelete}></Home>}></Route>
                <Route path="/todo/:id" element={<Todo todo={todo}></Todo>}></Route>
            </Routes>
        </div>
    );
};