import axios from "axios";
import { useState } from "react";

function Reg() {

 const [data, setData] = useState({
   username: "",
   email: "",
   password: ""
 });

 const handleChange = (e) => {
   setData({ ...data, [e.target.name]: e.target.value });
 };

 const submit = async () => {
   try {
     const res = await axios.post(
       "https://ttbackend-b0l8.onrender.com/register",
       data
     );
     console.log(res.data);
   } catch (err) {
     console.log(err);
   }
 };

 return (
   <>
     <h1>Registration Page</h1>

     <input
       type="text"
       name="username"
       placeholder="Enter your username"
       onChange={handleChange}
     />

     <input
       type="email"
       name="email"
       placeholder="Enter your email"
       onChange={handleChange}
     />

     <input
       type="password"
       name="password"
       placeholder="Enter your password"
       onChange={handleChange}
     />

     <button onClick={submit}>Submit</button>
   </>
 );
}

export default Reg;