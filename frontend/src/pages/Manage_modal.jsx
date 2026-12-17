import React from 'react'

function Manage_modal({website,setOpenModal}) {
    
  return (
    <div
    className='bg-black/5 fixed inset-0 flex justify-center items-center p-8'
    >
        <div
        className='bg-white relative flex flex-col gap-2 min-w-md rounded-3xl shadow-gray-900 shadow-lg transition-shadow p-8'
        >
            <button
            onClick={() => setOpenModal(false)}
            className='absolute top-4 right-5 text-2xl cursor-pointer'
            >
                ×
            </button>
            <h1 className='text-4xl font-serif font-extrabold'>{website.name} Account</h1>
            <h2 className='text-3xl font-serif font-bold'>Category: <span className='text-blue-500'>{website.category}</span></h2>
            <h2 className='text-3xl font-serif font-bold'>Status: <span className='text-green-500'>{website.status}</span></h2>
            <h2 className='text-3xl font-serif font-bold'>Detected From Gmail</h2>
        </div>
    </div>
  )
}

export default Manage_modal