import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Navbar() {

  const navItems = [
    {
      label:"Solutions",
      path:"/"
    },
    {
      label:"Resources",
      path:"/"
    },
    {
      label:"About Us",
      path:"/about"
    },
    {
      label:"Contact Us",
      path:"/contact"
    },
  ]
  const navigate = useNavigate()
  const [loggedIn,setLoggedIn] = useState(false)

  const handleLogout = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5000/api/v1/user/logout",
        {},
        {
          withCredentials: true
        }
      )
      window.location.reload()

      

    } catch (error) {
      console.log("Logout Error :", error)
    }
  }
          async function c(){
              const response = await axios.get(
           "http://localhost:5000/api/v1/user/current-user",
           {
             withCredentials:true
           }
         );
         if(response.data.success){
            setLoggedIn(true)
         }
          }
          c();

  return (

    <div className='w-full bg-[#081133] sticky top-0 z-50 shadow-md'>

      <div className='max-w-7xl mx-auto h-20 px-6 md:px-10 flex items-center justify-between'>

        <img  className='w-55 h-40 pt-5' src="/logo.png" alt="lofo" />

        <div className='hidden lg:flex gap-10 text-white font-semibold text-lg'>

          {
            navItems.map((item, index) => (

              <h1
                key={index}
                className='cursor-pointer hover:text-green-400 transition duration-300'
                onClick={()=>navigate(item.path)}
              >
                {item.label}
              </h1>

            ))
          }

         { loggedIn ? <button
            className='rounded-2xl text-blue-400 h-10 w-20 bg-white font-extrabold cursor-pointer hover:bg-gray-500'
            onClick={handleLogout}
          >
            Logout
          </button>
          :
          ""
}
        </div>

      </div>

    </div>
  )
}

export default Navbar