import React, { useState, useMemo } from "react";

function Usememotwo() {
  const [number, setNumber] = useState(0);

  const doubleNumber = (num) => {
    console.log("Calculating...");
    return num * 2;
  };

  const result = useMemo(() => doubleNumber(number), [number]);

  return (
    <div>
      <h1>Number: {number}</h1>
      <h2>Double: {result}</h2>
      <button onClick={() => setNumber(number + 1)}>Increment</button>
    </div>
  );
}

export default Usememotwo;
