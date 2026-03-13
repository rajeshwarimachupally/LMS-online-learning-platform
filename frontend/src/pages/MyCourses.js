
import React,{useEffect,useState} from "react";

export default function MyCourses(){

 const [courses,setCourses]=useState([])

 useEffect(()=>{
  const data=JSON.parse(localStorage.getItem("enrolled")||"[]")
  setCourses(data)
 },[])

 return(
  <div className="container mt-4">
   <h2>My Enrolled Courses</h2>

   <div className="row">
   {courses.map((c,i)=>(
    <div className="col-md-4 mb-4" key={i}>
     <div className="card">
      <img src={c.thumbnail} className="card-img-top"/>
      <div className="card-body">
       <h5>{c.title}</h5>
       <iframe width="100%" height="200"
        src={c.video}
        title="course video"
        allowFullScreen>
       </iframe>
      </div>
     </div>
    </div>
   ))}
   </div>
  </div>
 )
}
