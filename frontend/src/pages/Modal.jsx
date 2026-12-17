import React from 'react'

function Modal({open,setOpen}) {
  if(!open) return null;
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/v1/auth/google";
  };
  return (
    <div className='bg-black/50 fixed inset-1 flex justify-center items-center z-50'>
     <div className='bg-white w-[90%] max-w-md rounded-2xl p-8 relative'>
      <button
      onClick={()=>setOpen(false)}
      className='absolute top-4 right-4 text-2xl'
      >
       ×
      </button>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">

          Start Free Trial

        </h1>

        <p className="text-gray-500 mb-6">

          Find websites connected to your Gmail account

        </p>
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-black text-white py-3 rounded-xl cursor-pointer hover:bg-gray-800 transition"
        >

          Continue with Google

        </button>
     </div>
    </div>
  )
}

export default Modal