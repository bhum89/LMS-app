import React, { useState } from 'react'


function Login() {
  //Toggle button login aur sign up ke liye 
    const[isLogin,setIsLogin]=useState(true);

    //ye store karke rakhta hai values aur unhe yaad bhi takhta hai
    const [formData,setFormData]=useState({
      email: "",
      password:"",
      confirmpassword:""

    });
 
    //ye form submit karne ke liye
    const handleSubmit =(e)=>{
      e.preventDefault();//esse page baar baar reload nhi hota
      console.log("Form Submitted");

      console.log(formData);
    }

  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-100'>
        <div className='bg-white shadow-lg rounded-2xl p-8 w-full max-w-md'>
            <div className='flex justify-center mb-6'>
                <button className={ isLogin? 'active' : ''} onClick={()=>setIsLogin(true)  }>Login</button>
                <button className={!isLogin? 'active' : ''} onClick={()=>setIsLogin(false)}>Sign up</button>
            </div>
            {isLogin ? <>
            <div className='form'>
                <h2>Login Form</h2>
                <form  onSubmit={handleSubmit}>
                <div>
                <label htmlFor='email' className=''></label>
                <input type='email' id='email' value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} placeholder='Enter You Email' required  />
                </div>
                <div>
                <label htmlFor='password' className=''></label>
                <input type='password' id='password' value={formData.password} onChange={(e)=>setFormData({...formData, password: e.target.value})} placeholder='Enter your Password' required/>
                </div>
                <br/>
                <a href='#'>Forget Password?</a>
                <button type='submit'>login</button>
                <p>Not a Member?<a href='#' onClick={()=>setIsLogin(false)}> Sign Up NOw</a></p>
                </form>
                </div></>:
                <div className='form'>
                  <h2>SignUp Form</h2>
                  <form   onSubmit={handleSubmit} >
                    <div>
                      <label htmlFor='signup-email' ></label>
                   <input type ='email' id='signup-email' value={formData.email} onChange={(e)=>setFormData({...formData,email:e.target.value})} placeholder='Enter your Email' required/>
                   </div>
                   <div>
                    <label htmlFor='signup-password'></label>
                   <input type='password' id='signup-password' value={formData.password} onChange={(e)=>setFormData({...formData,password:e.target.value})} placeholder='Enter your Password' required/>
                   </div>
                   <div>
                    <label htmlFor='confirm-password'></label>
                   <input type='password' id='confirm-password' value={formData.confirmpassword} onChange={(e)=>setFormData({...formData,confirmpassword:e.target.value})} placeholder='confirm password' required/>
                   </div>
                   <br/>
                   <button type='submit'>Sign Up</button>
                   </form> 
                  </div>
                }
        </div>
    </div>
  )
}

export default Login