
import React, {useState} from "react";

function Even(props) {
    console.log(props.num)
    return (
        <div>
            {props.num % 2 === 0
            ? <p>짝수임</p>
            : <p>홀수임</p>
            }
        </div>
    );
}

export default Even;