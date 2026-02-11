import { useRef } from 'react';

function ClearInput()
{
    const inputRef=useRef(null);

    const handleClear=()=>{
        inputRef.current.value="";
    }

    return(
        <>

        <input ref= {inputRef} type="text" placeholder="Type here..."/>

        <br/><br/>

        <button onClick={handleClear}>Clear Input</button>

        
        </>
    );
}

export default ClearInput;