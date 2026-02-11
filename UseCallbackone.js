import React, { useState, useCallback } from "react";

function UseCallbackone() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

 
  const showAlert = useCallback(() => {
    alert("Count is: " + count);
  }, [count]); 

  return (
    <div>
      <h1 style={{backgroundColor:"red", color:"white"}}>UseCallback</h1>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      {/*<input
        type="text"
        placeholder="Type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />*/}

      <button onClick={showAlert}>Show Count</button>
    </div>
  );
}

export default UseCallbackone;
