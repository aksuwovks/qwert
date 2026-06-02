import { Link } from "react-router-dom";

export default function TodoItem({id, isDone, content, createdDate, onUpdate, onDelete}){

    function onChangeCheck(){
        onUpdate(id)
    }
    function onClickDelete(){
        onDelete(id)
    }
    return(
        <div className="TodoItem">
            <input type="checkbox"
                className="checkbox_col"
                checked={isDone}
                onChange={onChangeCheck}/>
                
            <Link className="title_col" to={`/todo/${id}`}>{content}</Link>
            <div className="date_col">{new Date(createdDate).toLocaleDateString()}</div>
            <button 
                className="btn_col"
                onClick={onClickDelete}
                >삭제</button>
        </div>
    );
}