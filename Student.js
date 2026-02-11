function Student({name,age,degree,city})
{
    return(
        <>
        <h1 style={{backgroundColor:"red", color:"white", padding:"13px", textAlign:"center"}}>Students details</h1>
        <div className="style">
        <h2> Name:{name}</h2>
        <h2> Age:{age}</h2>
        <h2> degree:{degree}</h2>
        <h2> City:{city}</h2>
        </div>
        </>
    );
}
export default Student;