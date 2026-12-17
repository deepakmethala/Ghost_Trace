import React from 'react'

function Contact_Us() {

  return (

    <div className='min-h-screen bg-gray-100 py-16 px-6'>

      <div className='max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10'>

        <h1 className='text-5xl font-bold text-center text-gray-800 mb-10'>
          Contact Us
        </h1>

        <div className='flex flex-col gap-8'>

          <div>

            <h2 className='text-2xl font-semibold text-blue-600'>
              Email
            </h2>

            <p className='text-lg text-gray-700 mt-2'>
              support@accdelete.com
            </p>

          </div>

          <div>

            <h2 className='text-2xl font-semibold text-blue-600'>
              Developer
            </h2>

            <p className='text-lg text-gray-700 mt-2'>
              Team AccDelete
            </p>

          </div>

          <div>

            <h2 className='text-2xl font-semibold text-blue-600'>
              Project
            </h2>

            <p className='text-lg text-gray-700 mt-2'>
              Account Detection & Management Platform
            </p>

          </div>

          <div>

            <h2 className='text-2xl font-semibold text-blue-600'>
              Support
            </h2>

            <p className='text-lg text-gray-700 mt-2'>
              For queries, suggestions, or technical issues contact us through email.
            </p>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Contact_Us