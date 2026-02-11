import { useState } from 'react';
function Name(){
    const[name,setName]=useState("");
    return(
        <div>
            <h1>Your Name is:{name}</h1>
            <button onClick={()=>setName("Kala")}>Click Me</button>
        </div>
            

    );
}

export default Name;