import { useState } from "react";

function TextBox() {
  const [text, setText] = useState("");

  return (
    <>
      <h2>Type Something:</h2>
      <input 
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: {text}</p>
    </>
  );
}

export default TextBox;
