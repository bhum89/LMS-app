import React from "react";
import { useNavigate } from "react-router-dom";

function SignIn (){
const navigate=useNavigate();
const handleSubmit=(e)=>{
    e.preventDefault();
    console.log("Form Submitted");

    navigate('/')
};

return(
    <div className="flex justify-center items-center min-h-screen bg-grey-100"> 
 <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
    <h1 className="text-2xl font-bold text-center mb-2">Sign in to my Application</h1>
    <h3 className="text-gray-600 text-center mb-6">Welcome back!Please sign in to continue</h3>
    <button type="button" className="w-full bg-blue-500 text-white py-2 rounded-md mb-4">Continue with Google</button>
    <div className="flex items-center mb-4">
    <hr className="flex-grow border-gray-300"/>
    <span className="mx-2 text-gray-500">or</span>
    <hr className="flex-grow border-gray-300"/>
    </div>
    <form onSubmit={handleSubmit}>
    <div className="mb-4">
        <label  htmlFor="email" className="block text-gray-700 mb-1">Email</label>
        <input type="email" id="email" placeholder="Enter Your Email" required  className="w-full border px-3 py-2 rounded-md focus:outline-none focus:border-blue-400"/>

    </div>

    <div className="mb-4">
        <label htmlFor="password" className="block text-gray-700 mb-1">Password</label>
        <input type="password" id="password" placeholder="Enter Your Password" required className="w-full border px-3 py-2 rounded-md focus:outline-none focus:bolder-blue-400" />
    </div>
       
       <div className="text-right mb-4">
        <a href="#"  className="text-sm text-blue-500 hover:underline">
            Forgot Password?
        </a>
       </div>
       <div className="mb-4">
    <button type='submit'  className="w-full bg-blue-500 text-white rounded-md mb-4" >Continue</button>
    </div>
    </form >
    <div>
        <p className="text-center mt-4 text-gray-600">Don't have an account ? {" "}<button type="button" className="text-blue-600 hover:underline" >Signup</button>
    </p>
    </div>
 </div>
 </div>
);

}
 export default SignIn;