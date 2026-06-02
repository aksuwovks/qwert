import { useParams, Link } from "react-router-dom"


export default function Todo({idRef, todo}) {
    const {id} = useParams(); // :id URL paramemter
    return(
        <div>
            <div>Todo</div>
            <div>{id} 번째 Todo 페이지 입니다</div>
            <div>내용: {todo[id].content}</div>
            {todo[id].isDone ? <div>상태 : 완료</div> : <div>상태 : 미완료</div>}
            <div>생성일: {new Date(todo[id].createDate).toLocaleDateString()}</div>
            <Link to={"/"}>목록으로 돌아가기</Link>
        </div>
    )
}