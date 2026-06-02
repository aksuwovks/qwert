import TodoItem from "./TodoItem";
import { useState } from "react";

export default function TodoList({todo, onUpdate, onDelete}){
    const [search, setSearch] = useState("");

    function onChangeSearch(e){
        setSearch(e.target.value);
    }

    //output --> todo or todo 중 일부
    // Todo 필터
    function getSearchResult() {
        return search === ""
        ? todo
        : todo.filter((item)=>item.content.includes(search))
    }
    return(
        <div>
            <input
                value={search}
                onChange={onChangeSearch}
                type="text"
                className="search"
                placeholder="검색"/>

            {getSearchResult().map((item)=>(
                <TodoItem key={item.id} {...item}
                onUpdate={onUpdate}
                onDelete={onDelete}></TodoItem>
            ))}
        </div>
    );
}