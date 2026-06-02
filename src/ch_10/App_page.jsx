import { Routes, Route } from 'react-router-dom';
import Home from '../ch_09/Home';
import Todo from './pages/Todo';
import { useRef, useState } from 'react';

const mockTodo = [
    {
        id : 0,
        isDone: false,
        content: "리액트 공부하기",
        createDate: new Date().getTime()
    },
    {
        id : 1,
        isDone: false,
        content: "팀 구성하기",
        createDate: new Date().getTime()
    },
    {
        id : 2,
        isDone: false,
        content: "프로젝트 계획서 작성하기",
        createDate: new Date().getTime()
    },
]

export default function App() {
    const [todo, setTodo] = useState(mockTodo);
    const idRef = useRef(3);
    return(
        <div>
            <Routes>
                <Route path="/" element={<Home todo={todo} setTodo={setTodo} idRef={idRef}></Home>} ></Route>
                <Route path="/todo/:id" element={<Todo idRef={idRef} todo={todo}></Todo>} ></Route>
            </Routes>
            <div>
            </div>
        </div>
    )
}