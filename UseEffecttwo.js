import {useEffect, useState} from "react";

{/*function Useeffecttwo(){

    useEffect(()=>{alert("Welcome to our page")},[]);
    return(
        <>
        <h1>Hello Word!!!</h1>
        </>
    );
}
export default Useeffecttwo;
*/}




//import {useEffect,useState} from "react";

function Useeffecttwo(){
    const[name,setName]=useState("");

    useEffect(()=>{console.log("Name Changed...")},[name]);
    return(
        <>
        
        <h1 style={{color:"blue"}}>Name: {name}</h1>
        <button onClick={()=>setName("kala")}>set</button>
        </>
    );
}
export default Useeffecttwo;
