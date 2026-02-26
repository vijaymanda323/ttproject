import axios from "axios";
import { useEffect, useState } from "react";

function Reg(){
 const [data,setData]=useState(
    {
        name:"",
        email:"",
        password:""
    }
 )
 const changeName=(e)=>{
    setData({...data,[e.target.name]:e.target.value})

}
const changeEmail=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
}
const changePassword=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
}
const submit=()=>{
try{
    axios.post("http://localhost:8080/reg",data).then((res)=>{
        console.log(res.data)
    })
}catch(err){
    console.log(err)
}
}
return(
    <>
    <h1>Registration Page</h1>
    <input type="text" name="name" placeholder="Enter your name" onChange={changeName}/>
    <input type="email" name="email" placeholder="Enter your email" onChange={changeEmail}/>
    <input type="password" name="password" placeholder="Enter your password" onChange={changePassword}/>
    <button onClick={submit}>Submit</button>
    </>
)
}
export default Reg