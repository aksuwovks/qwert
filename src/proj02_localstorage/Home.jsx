import Header from "./Header";
import TodoEditor from "./TodoEditor";
import TodoList from "./TodoList";
import "./App.css"

export default function Home({todo, onCreate, onUpdate, onDelete}){
    return(
        <div className="App">
            <Header></Header>
            <TodoEditor onCreate={onCreate}></TodoEditor>
            <TodoList todo={todo} onUpdate={onUpdate} onDelete={onDelete}></TodoList>

        </div>
    );
}