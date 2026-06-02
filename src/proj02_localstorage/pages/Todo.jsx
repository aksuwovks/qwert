import { useParams } from "react-router-dom";

export default function Todo({todo}){
    const {id} = useParams(); //:id 라고 하는 URL parameter가 들어감
    return(
        <div>
            <div>Todo 페이지입니다.</div>
            <div>{id} 번째 할 일</div>
            
            todo[id].isDone
            ?<div>- 상태: 완료</div>
            :<div>- 상태: 미완료</div>
            <div>- 내용: todo[id].content</div>
            
        </div>
    );
};