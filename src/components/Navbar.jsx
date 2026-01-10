import React from 'react'
import { MdLogin } from "react-icons/md";

function Navbar() {

  const registerpage = () => {
    window.location.href = '/register';
  }



  return (
    <div className='flex justify-between align-center py-4 bg-[#4480B1]'>
        <h2 className='ml-6 text-4xl font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent'>
            Jasiri Store
        </h2>

        <div className="flex mr-8 gap-6"> 
            <button className='flex text-white border-2 border-[#FFA60C] rounded-lg px-2 py-2 hover:text-white hover:bg-[#FFA60C] transition'><MdLogin className='mt-1.5 mr-2'/> Signin</button>
            <button className='text-white  bg-[#00FF04] py-2 px-2 rounded-xl hover:bg-green-400 transition' onClick={registerpage}>Get Started</button>
        </div>
    </div>
  )
}

export default Navbar