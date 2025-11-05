import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const Counter = () =>{
    const[count, setCount] = useState(0);

    const handleInc = () =>{
        setCount((prev => prev + 1))
    }

    useEffect (() =>{
       const timer = setTimeout(() =>{
        setCount(count + 1)
       },1000);
       return () => clearTimeout(timer);
    },[])
    return (
        <div>
            <h1>Counter</h1>
            <p>Count:{count}</p>
            <div>
            <button onClick={() => setCount((prev) => prev+1) }>INC</button>
            <button onClick={() => setCount((prev) => prev-1)}>DEC</button>
            </div>
        </div>
    )
}
export default Counter