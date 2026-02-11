import { useState } from "react";

function ShowHide() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow(!true)}>
        Toggle
      </button>

      {show && <h3>Hello React!</h3>}
    </>
  );
}

export default ShowHide;
