import React from 'react'

function Signup() {

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("Signup from Submitted");
    }
  return (
   <div className='flex justify-center items-center min-h-screen bg-gray-100' >
    <div className='bg-white shadow-lg round-2xl p-8 w-96'>
        <h1 className='text-2xl font-bold text-center mb-2'>Create an Acoount</h1>
        <h3 className='text-gray-600  text-center mb-6'>
            Join us and Start your Journey Today!
        </h3>

      <button type="button" className='w-full bg-blue-500 text-white py-2 rounded-md mb-4 hover:bg-blue-700 transition'>Continue with Google</button>
      <div className='flex items-center mb-4'>
        <hr className='flex-grow border-gray-300'/>
        <span className='mx-2 text-gray-500'>or</span>
        <hr className='flex-grow border-gray-300'></hr>
      </div>

      <form onSubmit={handleSubmit}>
        <div className='mb-4' >
           <label htmlFor='fullname' className='block text-gray-700 mb-1'>
            FullName
           </label>
           <input id="fullname" type='text' placeholder='Enter your Full name' required className='w-full border px-3 py-2 rouded-md focus:outline-none foucs:border-blue-400'/>

        </div>

        <div className='mb-4'>
            <label htmlFor='email' className='block text-gray-700 mb-1'>Eamil</label>
            <input id='email' type="email" placeholder='Enter your Email' required className='w-full border px-3 py-2 rounded-md focus:outline-none focus:border-blue-400'/>
        </div>

        <div className='mb-4'>
            <label htmlFor='password' className='block text-gray-700 mb-1'>Password</label>
            <input type='password' id='password' placeholder='Create Password' required className='w-full border px-3 py-2 rounded-md focus:outline-none focus:border-blue-400'/>
        </div>

        <button type='submit' className='w-full bg-blue-500 text-white-py-2 rounded-md hover:bg-blue-600 transitioning'>Sign Up</button> 
      </form>
      <div >
        <p className='text-center mt-4 text-gray-600'>Already have an Acoount?{" "}
            <a href='/Sign' className='text-blue-600 hover:underline'>
            Sign In</a>
        </p>
      </div>
    </div>
   </div>
  )
}

export default Signup;