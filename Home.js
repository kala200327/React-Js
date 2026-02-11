import { useContext } from "react";
import UserContext from "./context/UserContext";

function Home(){
  const name = useContext(UserContext);

  return (
    <>
       <h1>UseContext</h1>
       <h1>Hello {name}</h1>
    </>
  ); 
}

export default Home;
