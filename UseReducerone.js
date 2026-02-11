import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "INC":
      return state + 1;
    case "DEC":
      return state - 1;
    default:
      return state;
  }
}

function UseReducerone() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <>
      <h1 style={{backgroundColor:"red", color:"white"}}>UseReducer</h1>
      <h1>Count: {count}</h1>

      <button onClick={() => dispatch({ type: "INC" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DEC" })}>
        -
      </button>
    </>
  );
}

export default UseReducerone;
