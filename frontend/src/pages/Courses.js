import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { FiPlay, FiBookOpen } from "react-icons/fi";
import { Spinner } from "react-bootstrap";

export default function Courses() {

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search") || "";
    setSearchTerm(search);
  }, [location.search]);

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:5000/courses")
      .then((res) => {
        console.log("Courses Data:", res.data);
        setCourses(res.data);
        setFilteredCourses(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("API Error:", error);
        toast.error("Failed to load courses");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [courses, searchTerm]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search") || "";
    setSearchTerm(search);
  }, [location.search]);

  const enroll = (course) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to enroll!");
      return;
    }
    toast.success("Course Enrolled Successfully! 🎉");
    const enrolled = JSON.parse(localStorage.getItem("enrolled") || "[]");
    localStorage.setItem("enrolled", JSON.stringify([...enrolled, course]));
  };

  const watchCourse = (videoUrl) => {
    toast.info("Opening video preview...");
    window.open(videoUrl, "_blank");
  };

  return (
    <div className="container mt-4">
      <motion.h2 
       className="text-center mb-5"
       initial={{ y: -20 }}
       whileInView={{ y: 0 }}
       viewport={{ once: true }}
      >
        All Courses ({filteredCourses.length})
      </motion.h2>

      {searchTerm && (
        <motion.p className="text-center mb-4 text-muted">
          Showing results for "{searchTerm}"
        </motion.p>
      )}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" className="spinner text-primary" />
          <p className="mt-3">Loading courses...</p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <motion.div 
         className="text-center py-5"
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
        >
          <h4>No courses found</h4>
          <p className="text-muted">Try a different search term</p>
        </motion.div>
      ) : (
        <div className="row">
          {filteredCourses.map((c) => (
            <motion.div 
             className="col-md-4 mb-5" 
             key={c.id}
             whileHover={{ y: -10 }}
             whileTap={{ scale: 0.98 }}
            >
              <div className="card h-100">
                <img
                  src={c.thumbnail}
                  className="card-img-top"
                  alt={c.title}
                  style={{height: '200px'}}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{c.title}</h5>
                  <p className="text-muted">
                    <FiBookOpen className="me-1" /> {c.instructor}
                  </p>
                  <p className="text-success fw-bold fs-5 mb-3">${c.price}</p>
                  <div className="mt-auto">
                    <button
                      className="btn btn-primary me-2 w-100 mb-2"
                      onClick={() => enroll(c)}
                    >
                      <FiBookOpen className="me-1" />
                      Enroll Now
                    </button>
                    <button
                      className="btn btn-success w-100"
                      onClick={() => watchCourse(c.video)}
                    >
                      <FiPlay className="me-1" />
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}