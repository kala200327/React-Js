import { useState, useEffect } from "react";

function Useeffectone() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <>
      <h1 style={{backgroundColor:"red", color:"white"}}>UseEffect</h1>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}

export default Useeffectone;
