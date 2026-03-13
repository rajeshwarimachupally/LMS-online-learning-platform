
import React,{useState} from "react";
import { toast } from "react-toastify";

export default function Register(){

 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [pass,setPass]=useState("");

 const register=(e)=>{
  e.preventDefault()
  localStorage.setItem("token", "user_logged_in");
  toast.success("Registration Successful!");
  window.location.href = "/courses";
 }

 return(
  <div className="container mt-5">
   <h2>Register</h2>
   <form onSubmit={register}>
    <input className="form-control mb-3"
     placeholder="Name"
     onChange={e=>setName(e.target.value)}/>

    <input className="form-control mb-3"
     placeholder="Email"
     onChange={e=>setEmail(e.target.value)}/>

    <input className="form-control mb-3"
     type="password"
     placeholder="Password"
     onChange={e=>setPass(e.target.value)}/>

    <button className="btn btn-success">Register</button>
   </form>
  </div>
 )
}
