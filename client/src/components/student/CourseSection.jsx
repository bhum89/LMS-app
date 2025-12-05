import { AppContext } from '../../content/AppContext'
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import CourseCard from './CourseCard'

function CourseSection() {
  const {allCourses}=useContext(AppContext)
  return (
    <div className='py-20 md:px-40 px-8'>
      <h2 className='text-3xl font-medium text-grat-900'>Learn From the Best</h2>
      <p className='text-sm md:text-base text-gray-500 mt-5'>Discover our top-rated courses across various categories, 
        From coding and design to <br/>business and wellness,
        our Courses are crafted to deliver results.</p>
     
       <div className='grid grid-cols-4 px-4 md:px-0 md:my-16 my-10 gap-4 '>
        {allCourses.slice(0,4).map((course,index)=><CourseCard key={index} course={course}/>)}
       </div>
     
      <Link  to={'/course-list'} onClick={()=>scrollTo(0,0)} className='text-gray-500 border border-gray-500/30 px-15 py-3 rounded mt-6 inline-block'>Show all courses</Link>
    </div>
  )
}

export default CourseSection