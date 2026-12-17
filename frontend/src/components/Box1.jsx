import React from 'react'

function Box1({ icon: Icon, text }) {
  return (
    <div className='flex pl-5 gap-5 items-center bg-blue-100 rounded-3xl w-120 h-30 shadow-2xl hover:scale-105 transition'>

      <Icon size={50} />

      <h2 className='text-2xl font-sans font-semibold'>
        {text}
      </h2>

    </div>
  )
}

export default Box1