
function Event() {
    function handleOnClick(e) {
        console.log(e);
        console.log(e.target.name);
        alert(e.target.name + "버튼을 클릭했음");
    }
    return (
        <div>
            <button name ="A" onClick={handleOnClick}>클릭</button>
        </div>
    )
}

export default Event;