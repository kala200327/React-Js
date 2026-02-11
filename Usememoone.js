import React, { useState, useMemo } from "react";

function Usememoone() {
  const [count, setCount] = useState(0);

  
  const doubleNumber = (num) => {
    console.log("Calculating...");
    return num * 2;
  };

  
  const result = useMemo(() => doubleNumber(count), [count]);

  return (
    <div>
      <h1 style={{backgroundColor:"red", color:"white"}}>UseMemo</h1>
      <h1>Count: {count}</h1>
      
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Usememoone;
