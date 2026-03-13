
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { motion } from "framer-motion";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import MyCourses from "./pages/MyCourses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/NavBar";
import "react-toastify/dist/ReactToastify.css";

function App(){
 return(
  <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/" element={
     <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <Home/>
     </motion.div>
    }/>
    <Route path="/courses" element={
     <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <Courses/>
     </motion.div>
    }/>
    <Route path="/mycourses" element={
     <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <MyCourses/>
     </motion.div>
    }/>
    <Route path="/login" element={
     <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <Login/>
     </motion.div>
    }/>
    <Route path="/register" element={
     <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
      <Register/>
     </motion.div>
    }/>
   </Routes>
   <ToastContainer position="top-right" theme="dark" />
  </BrowserRouter>
 )
}
export default App;
