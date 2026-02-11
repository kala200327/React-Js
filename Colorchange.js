import { useState } from 'react';

function Colorchange(){
    const[color,setColor]=useState("black");
    return(
        <>

        
        <h1>Color Change:{color}</h1>
        <input  
        type="text"
        placeholder="Type something..." 
        style={ {color: color } }></input>

        <br /><br />
        

        <button onClick={()=>setColor("red")}>Red</button>
        <button onClick={()=>setColor("blue")}>Blue</button>
        <button onClick={()=>setColor("green")}>Green</button>
        </>
    );
}
export default Colorchange;