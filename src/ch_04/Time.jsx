


function Time(props) {
    return (
        <div>
            <h1>{props.name}현재 시간</h1>
            <h2>{new Date().toLocaleTimeString("ko-KR")}</h2>
        </div>
    );
}

export default Time;