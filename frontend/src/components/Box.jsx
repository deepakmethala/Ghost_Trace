import React from 'react'
import { File } from 'lucide-react'

function Box(props) {
  return (
    <div className='flex pl-5 gap-5 items-center bg-blue-100 rounded-3xl w-120 h-30 hover:scale-105 transition shadow-2xl'>
                <File size={50}/>
                <div>
                <h2 className='text-2xl font-sans font-semibold'>Your Document</h2>
                
                <h2 className='text-1xl text-gray-500'>PDF 2.4 MB</h2>
                <input type="range" name="r" id="r" value={100} className='w-80'/>
                </div>
    </div>
  )
}

export default Box