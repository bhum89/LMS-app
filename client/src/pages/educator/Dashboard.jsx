import { assets, dummyDashboardData } from '../../assets/assets/assets'
import Loading from '../../components/student/Loading'
import { AppContext } from '../../content/AppContext'
import React, { useContext, useEffect, useState } from 'react'
import { PrefetchPageLinks } from 'react-router-dom'

function Dashboard() {
  const{currency}=useContext(AppContext)
  const [dashboarddata,setDashboardData]=useState(null)

  const fetchDashboardData=async()=>{
    setDashboardData(dummyDashboardData)
  }

  useEffect(()=>{
    fetchDashboardData()
  },[])
  return  dashboarddata ? (
    <div className='min-h-screen flex flex-col item
    s-start justify-between gap-8 md:p-8 md:pb-0 p-4 pb-0'>
      <div className='space-y-5'>
        <div className='flex flex-wrap gap-5 items-center'>
          <div className='flex items-center gap-3 shadow-card border border-blue-5000 p-4 w-56 rounded-md'>
            <img src={assets.patients_icon} alt='patients_icon'/>
            <div>
              <p className='text-2xl font-medium text-gray-600'>{dashboarddata.enrolledStudentsData.length}</p>
              <p className='text-base text-gray-500'>Total Enrollements</p>
            </div>
          </div>
          <div className='flex items-center gap-3 shadow-card border border-blue-500 p-4 w-56 rounded-md'>
            <img src={assets.appointments_icon} alt='patients_icon'/>
            <div>
              <p className='text-2xl font-medium text-gray-600'>{dashboarddata.totalCourses}</p>
              <p className='text-base text-gray-500'>Total Course</p>
            </div>
          </div>
          <div className='flex items-center gap-3 shadow-card border border-blue-500 p-4 w-56 rounded-md'>
            <img src={assets.earning_icon} alt='patients_icon'/>
            <div>
              <p className='text-2xl font-medium text-gray-600'>{currency}{dashboarddata.totalEarnings}</p>
              <p className='text-base text-gray-500'>Total Earnings</p>
            </div>
          </div>
        </div>
        <div>
          <h2 className='pb-4 text-lg font-medium'>Latest Enrollement</h2>
          <div className='flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20'>
          <table className='table-fixed md:table-auto w-full overflow-hidden'>
            < thead className='text-gray-900 border-b border-gray-500/20 text-sm text-left'>
            <tr>
              <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">#
              </th>
              <th className='px-4 py-3 font-semibold '>Student Name</th>
              <th className='px-4 py-3 font-semibold '>Course Title</th>
            </tr>

            </thead>
<tbody className='text-sm text-gray-500'>{dashboarddata.enrolledStudentsData.map((item,index)=>(
  <tr key={index} className='border-b border-gray-500/20 '>
    <td className='px-4 py-3 text-center hidden sm:table-cell'>{index+1}</td>
    <td className='md:px-4 px-2 py-3 flex items-center spaces-x-3'>
      <img src={item.student.imageUrl} alt='Profile' className='w-9 h- rounded-full'/>
      <span className='truncate'>{item.student.name}</span>
    </td>
    <td className='px-4 py-3 truncate'>{item.courseTitle}</td>
  </tr>
)) }</tbody>
            </table>
            </div>
        </div>
      </div>
    </div>
  ):<Loading/>
}

export default Dashboard