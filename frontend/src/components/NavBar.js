
import React,{useState} from "react";
import {Navbar,Container,Nav,Form,FormControl,Button} from "react-bootstrap";
import {useNavigate} from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";

export default function NavBar(){

 const [search,setSearch]=useState("");
 const navigate=useNavigate();

 const handleSearch=(e)=>{
  e.preventDefault();
  navigate("/courses?search="+search);
 }

 return(
  <motion.div initial={{ y: -60 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
   <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-lg">
    <Container>
     <motion.div whileHover={{ scale: 1.05 }}>
      <Navbar.Brand className="fs-3 fw-bold">LMS Platform</Navbar.Brand>
     </motion.div>
     <Nav className="me-auto">
      <motion.div whileHover={{ scale: 1.1 }}><Nav.Link href="/">🏠 Home</Nav.Link></motion.div>
      <motion.div whileHover={{ scale: 1.1 }}><Nav.Link href="/courses">📚 Courses</Nav.Link></motion.div>
      <motion.div whileHover={{ scale: 1.1 }}><Nav.Link href="/mycourses">⭐ My Courses</Nav.Link></motion.div>
      {localStorage.getItem("token") ? (
        <motion.div whileHover={{ scale: 1.1 }}><Nav.Link href="/login" onClick={() => localStorage.removeItem("token")}>🚪 Logout</Nav.Link></motion.div>
      ) : (
        <motion.div whileHover={{ scale: 1.1 }}><Nav.Link href="/login">🔐 Login</Nav.Link></motion.div>
      )}
     </Nav>

     <Form className="d-flex" onSubmit={handleSearch}>
      <motion.div 
       className="position-relative me-2"
       whileFocus={{ scale: 1.02 }}
      >
       <FormControl
        type="search"
        placeholder="Search courses..."
        className="ps-5"
        onChange={(e)=>setSearch(e.target.value)}
        style={{borderRadius: '25px'}}
       />
       <FiSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={20} />
      </motion.div>
      <motion.div whileHover={{ scale: 1.05 }}>
       <Button type="submit" variant="success" className="rounded-pill px-4">
        <FiSearch className="me-1" /> Search
       </Button>
      </motion.div>
     </Form>
    </Container>
   </Navbar>
  </motion.div>
 )
}
