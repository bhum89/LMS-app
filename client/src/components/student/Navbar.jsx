import React, { useContext } from 'react'
import {assets} from '../../assets/assets/assets'
import { Link } from 'react-router-dom'
// import { useClerk , UserButton, useUser } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../content/AppContext';
function Navbar() {
 const navigate =useNavigate();
 const isEducator=useContext(AppContext)
  const isCourseListPage = location.pathname.includes('/course-list');
  // const {openSignIn} = useClerk()
  // const {user} = useUser()
  const handlesubmit=()=>{
navigate('/signup');
  }

  return (
    <div className={` w-screen flex items-center justify-between px-6 sm:px-10 md:px-14 lg:px-36 border-gray-300  ${isCourseListPage ? 'bg-white' : 'bg-cyan-100/70'}`}>
      <img onClick={()=>navigate('/')} src={assets.logo} alt='Logo' className='w-28 lg:w-32 cursor-pointer' />
      <div  className='hidden md:flex items-center gap-5 text-gray-500'>
        <div className='flex items-center gap-5'>
              <button onClick={()=>{navigate('/educator')}}>{ isEducator?'Educator Dashboard': 'Become Dashboard'}</button>
           <Link to='/my-enrollements'> My Enrollments </Link>
        </div>
        
        <button onClick={handlesubmit} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition">Create Account</button>
      </div>
      <div className='md:hidden flex items-center gap-2 sm:gap-5 text-gray-500'>
        <div>
          <button onClick={()=>{navigate('/educator')}}>{ isEducator?'Educator': 'Become Dashboard'}</button>
          <Link to='/my-enrollements'>My Enrollements</Link>
        </div>
        <button><img src={assets.user_icon} alt=''/></button>
      </div>
    </div>
  )
}

export default Navbar