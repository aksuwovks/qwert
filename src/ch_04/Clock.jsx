import React from "react";


function Clock(){
    <div>
        <h1>현재 시간</h1>
        <h2>{new Date().toLocaleTimeString("ko-KR")}</h2>
    </div>
}

export default Clock;