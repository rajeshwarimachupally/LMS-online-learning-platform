
import React,{useState} from "react";
import { toast } from "react-toastify";

export default function Login(){

 const [email,setEmail]=useState("");
 const [pass,setPass]=useState("");

 const login=(e)=>{
  e.preventDefault()
  localStorage.setItem("token", "user_logged_in");
  toast.success("Login Successful!");
  window.location.href = "/courses";
 }

 return(
  <div className="container mt-5">
   <h2>Login</h2>
   <form onSubmit={login}>
    <input className="form-control mb-3"
     placeholder="Email"
     onChange={e=>setEmail(e.target.value)}/>

    <input className="form-control mb-3"
     type="password"
     placeholder="Password"
     onChange={e=>setPass(e.target.value)}/>

    <button className="btn btn-primary">Login</button>
   </form>
  </div>
 )
}
