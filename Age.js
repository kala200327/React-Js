import { useState } from 'react';

function Age(){
    const [age,setAge]=useState("18");

    return(
        <>
        <br/><br/><br/>
        <input 
        type="number"
        placeholder="Enter your age"
        onChange={(e)=>setAge(e.target.value)}></input>

        <h1>Your Age:{age}</h1>


        
        
        </>
    );
}
export default Age;