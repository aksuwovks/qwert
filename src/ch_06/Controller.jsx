


export default function Controller({handleSetCount, count}) {
    return (
        <div className="Controller">
            <button onClick= {()=> handleSetCount(-1)}>-1</button>
            <button onClick= {()=> handleSetCount(-10)}>-10</button>
            <button onClick= {()=> handleSetCount(-100)}>-100</button>
            <button onClick= {()=> handleSetCount(1)}>+1</button>
            <button onClick= {()=> handleSetCount(10)}>+10</button>
            <button onClick= {()=> handleSetCount(100)}>+100</button>
            <button onClick= {()=> handleSetCount(-count)}>초기화</button>
        </div>
    );
}