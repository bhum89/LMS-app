import React from "react"
import {Route,Routes, useMatch} from 'react-router-dom'
import Home from "./pages/students/Home"
import CourseList from "./pages/students/CourseList"
import CourseDetails from "./pages/students/CourseDetails"
import MyEnrollements from "./pages/students/MyEnrollement"
import Player from "./pages/students/Player"
import Loading from "./components/student/Loading"
import Educator from "./pages/educator/Educator"
import Dashboard from "./pages/educator/Dashboard"
import Addcourse from "./pages/educator/Addcourse"
import Mycourse from "./pages/educator/Mycourse"
import StudentsEnrolled from "./pages/educator/StudentsEnrolled"
import Navbar from "./components/student/Navbar"
import SignIn from "./components/student/SignIn"
import Signup from "./components/student/Signup"
import Login from "./components/student/Login"
import "quill/dist/quill.snow.css";

function App() {

  const isEducationRoute=useMatch('/educator/*')

    return (
      <div className="text-default min-h-screen bg-white">
        {!isEducationRoute && <Navbar/>}
       
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path="/Sign" element={<SignIn/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path='/course-list'  element={<CourseList />}/>
            <Route path='/course-list/:input' element={<CourseList/>}/>
            <Route path='/course/:id' element={<CourseDetails/>}/>
            <Route path='/my-enrollements' element={<MyEnrollements />}/>
            <Route path='/player/:courseId' element={< Player/>} />
            <Route path='loading/:path' element={< Loading/>}/>
            <Route path='/educator' element={< Educator/>}>
            <Route path='/educator' element={<Dashboard/>}/>
            <Route path='add-course' element ={<Addcourse/>}/>
            <Route path='my-courses' element={<Mycourse/>}/>
            <Route path='student-enrolled' element={<StudentsEnrolled/>}/>
</Route>
        </Routes>
      </div>
    )
}

export default App
