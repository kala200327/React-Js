import {useContext} from "react";
import UserContext from './context/UserContext';

function Theme(){
    const theme=useContext(UserContext);
    return(
        <>
        
        <h1>Theme:{theme}</h1>
        </>
    );
}
export default Theme;