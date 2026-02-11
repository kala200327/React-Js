import { useContext } from "react";
import { UserContext } from "./UserContext";

function UseContext() {
  const  name  = useContext(UserContext);

  return <h1>Hello {name}</h1>;
}
export default UseContext;

