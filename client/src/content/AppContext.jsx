import { dummyCourses } from "../assets/assets/assets";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export const AppContext = createContext()
import humanizeDuration from "humanize-duration";

export const AppContextProvider = (props)=>{

const currency=import.meta.env.VITE_CURRENCY
const navigate=useNavigate()


const[allCourses,setAllCourses]=useState([])
const[isEducator,setIsEducator]=useState([])
const[enrolledCourses,setEnrollCourses]=useState([])

const fetchAllCourses=async()=>{
  setAllCourses(dummyCourses)
}


//function to calulate average rating of course
const calculateRating=(course)=>{
  if(course.courseRatings.length===0){
    return 0;
  }
  let totalRating=0
  course.courseRatings.forEach(rating=>{
    totalRating+=rating.rating
  })

  return totalRating / course.courseRatings.length
}

const calculateChapterTime=(chapter)=>{
  let time=0
  chapter.chapterContent.map((lecture)=> time+=lecture.lectureDuration)
   return humanizeDuration(time*60*1000,{units: ["h","m"]})
}

const calculateCourseDuration =(course)=>{
let time=0
course.courseContent.map((chapter)=> chapter.chapterContent.map((lecture)=> time+= lecture.lectureDuration
))
return humanizeDuration(time*60*1000,{units:["h","m"]})
}

useEffect(()=>{
  fetchAllCourses()
   fetchUserEnrolledCourses()
},[])

const calculateNoOfLectures=(course)=>{
    let totalLectures=0;
  course.courseContent.forEach(chapter=>{
      if(Array.isArray(chapter.chapterContent)){
        totalLectures+=chapter.chapterContent.length;
      }
    });
    return totalLectures;
}

const fetchUserEnrolledCourses=async()=>{
  setEnrollCourses(dummyCourses)
}

const value={
      currency ,allCourses ,navigate,calculateRating,
      isEducator,setIsEducator ,calculateNoOfLectures,calculateCourseDuration,
      calculateChapterTime,enrolledCourses,fetchUserEnrolledCourses
    }
     
    return(


        <AppContext.Provider value={value}>
      {props.children}
        </AppContext.Provider>
    )
}