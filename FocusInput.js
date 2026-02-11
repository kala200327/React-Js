import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null); // Step 1: reference create pannrom

  const handleFocus = () => {
    inputRef.current.focus();    // Step 2: DOM input-a focus panrom
  };

  return (
    <>
      <h1>useRef - Focus Input Example</h1>

      <input ref={inputRef} type="text" placeholder="Type here..." />

      <br /><br />

      <button onClick={handleFocus}>Focus Input</button><br /><br /><br /><br />


    </>
  );
}

export default FocusInput;
