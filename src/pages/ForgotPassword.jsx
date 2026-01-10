import React from 'react'
import image from '../assets/images/download.jpg'

function ForgotPassword() {
  return (
    <div className="flex  w-full h-screen bg-gray-100">
        <div className="w-1/2 h-full flex items-center justify-center">
            <img src={image} alt="" className='w-[95%] h-[95%] rounded-tr-3xl rounded-bl-3xl' />
        </div>
        <div className="w-1/2 h-full flex flex-col items-center justify-center gap-6">
        <h2 className='text-center text-7xl rotate-45 opacity-30 font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent '>Jasiri Store</h2>
            <h2 className='text-xl font-semibold '>Forgot Your Password?</h2>
            <p className='text-gray-600 text-center w-3/4'>Enter your email address below and we'll send you a link to reset your password.</p>
            <form className='flex flex-col gap-4 w-3/4'>
                <input type="email" placeholder='Enter your email' className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400' />
                <button type="submit" className='w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition'>Send Reset Link</button>
            </form>
        </div>
    </div>
  )
}

export default ForgotPassword