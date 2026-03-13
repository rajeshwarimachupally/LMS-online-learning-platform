
import React from "react";
import { motion } from "framer-motion";
import { FiPlayCircle } from "react-icons/fi";

export default function Home(){
 return(
  <motion.div 
   className="hero text-white text-center py-5"
   initial={{ y: 50, opacity: 0 }}
   whileInView={{ y: 0, opacity: 1 }}
   transition={{ duration: 0.8 }}
   viewport={{ once: true }}
  >
   <div className="container">
    <motion.h1 
     className="mb-4"
     initial={{ scale: 0.8 }}
     animate={{ scale: 1 }}
     transition={{ duration: 0.6 }}
    >
     Online Learning Platform
    </motion.h1>
    
    <motion.p 
     className="lead mb-4 typewriter"
     initial={{ width: 0 }}
     animate={{ width: '100%' }}
     transition={{ duration: 2.5, delay: 0.5 }}
    >
     "Education is the most powerful weapon which you can use to change the world."
    </motion.p>

    <div className="alert alert-info alert-dismissible fade show bg-transparent border-0 mb-5" style={{maxWidth: '600px', margin: '0 auto'}}>
     <strong>✨ Discover Excellence:</strong> Browse our professional courses in Web Development, Programming Languages and Artificial Intelligence.
    </div>

    <motion.div
     className="d-flex flex-column flex-md-row justify-content-center gap-3"
     initial={{ y: 30, opacity: 0 }}
     whileInView={{ y: 0, opacity: 1 }}
     transition={{ duration: 0.6, delay: 0.2 }}
     viewport={{ once: true }}
    >
     <motion.button 
      className="btn btn-light btn-lg px-5"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
     >
      <FiPlayCircle className="me-2" />
      Explore Courses
     </motion.button>
     <motion.button 
      className="btn btn-outline-light btn-lg px-5"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
     >
      Get Started Free
     </motion.button>
    </motion.div>
   </div>
  </motion.div>
 )
}
