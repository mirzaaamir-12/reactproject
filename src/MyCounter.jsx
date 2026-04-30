import { useState, useReducer } from "react";
const initialState = 0;
const reducer = (count, action) => {  // decide what action will occur

    switch(action){
        case "increment":
            return count + 1;
        case "decrement":
            return count - 1;
        default: 
        return count;     
    }
}
function MyCounter() {
    const[count, setCount] = useReducer(reducer, initialState);

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount("increment")}>increment</button>
            <button onClick={() => setCount("decrement")}>decrement</button>
        </div>
    );
};

export default MyCounter;