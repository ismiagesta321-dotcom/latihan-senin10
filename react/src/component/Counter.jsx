import { useState } from "react";

const Counter =()=>{
    //let count=0;
    const [count, setCount] =useState(0)
    const handleDecrement=()=>{
        //alert("Decrement")

        setCount(count - 1);
    }
const handleIncrement=()=>{
    //alert("Increment")

setCount(count + 1)
}

const handleResetCounter=()=>{
    //alert("Increment")

    setCount(0)
}

return (
<div style={{
    display : "flex",
    gap : "16px",
}}>
    <button onClick={handleDecrement}>Kurang</button>
    <p>{count}</p>
    <button onClick={handleDecrement}>Tambah</button>
    <button onClick={handleDecrement}>RESET</button>
</div>
)
}
export default Counter;
