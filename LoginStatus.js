function LoginStatus(props){
    return(
        <>
        <h2 style={{color:props.color}}>Status:{props.isLoggedIn? "Login Successful" : "Login Failed"}</h2>
        </>
    );
}
export default LoginStatus;