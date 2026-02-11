import { useRef } from "react";

function CountWithout() {
  
  const countRef = useRef(0);

  
  const increment = () => {
    countRef.current += 1;             
    console.log("Current Count:", countRef.current); 
  };

  return (
    <>
      <h1>Without Count Increment only Console </h1>
      <button onClick={increment}>Increment</button>
    </>
  );
}

export default CountWithout;
