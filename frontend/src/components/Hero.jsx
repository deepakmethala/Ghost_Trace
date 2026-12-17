import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../pages/Modal.jsx'
import axios from "axios"

import {
  ArrowRight,
  CircleSmall,
  Search,
  ShieldCheck,
  Trash2,
  File
} from 'lucide-react'

function Hero() {

  const navigate = useNavigate()

  const [open, setOpen] = useState(false)

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const features = [
    {
      icon: <Search size={24} />,
      title: "Account Detection"
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Risk Analysis"
    },
    {
      icon: <Trash2 size={24} />,
      title: "Account Management"
    }
  ]

  useEffect(() => {

    const checkUser = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/v1/user/current-user",
          {
            withCredentials: true
          }
        );

        if (response.data.success) {
          setIsLoggedIn(true);
        }

      } catch (error) {

        setIsLoggedIn(false);

      }

    }

    checkUser();

  }, []);

  return (

    <div className='w-full'>

      <div className='max-w-7xl mx-auto px-6 md:px-10 py-16'>

        <div className='grid lg:grid-cols-2 gap-14 items-center'>

          {/* LEFT SIDE */}

          <div className='flex flex-col gap-7'>

            <h1 className='
              text-5xl
              md:text-6xl
              font-bold
              leading-tight
              text-white
            '>

              Track &
              <br />

              Secure Your
              <br />

              Online Accounts

            </h1>

            <p className='
              text-lg
              text-gray-600
              leading-relaxed
              max-w-xl
            '>

              Discover websites linked to your email,
              analyze account security risks, detect
              breached accounts, and manage your
              digital presence from one dashboard.

            </p>

            <button
              className='
              w-fit
              px-7
              py-4
              rounded-2xl
              bg-green-500
              text-black
              font-semibold
              text-lg
              flex
              items-center
              gap-3
              hover:bg-gray-600
              cursor-pointer
              transition-all
            '
              onClick={() => {

                if (!isLoggedIn) {

                  navigate("/login");

                } else {

                  setOpen(true);

                }

              }}
            >

              Start Scanning

              <ArrowRight size={22} />

            </button>

          </div>

          {/* RIGHT SIDE */}

          <div className='flex justify-center'>

            <div className='
              w-full
              max-w-md
              bg-white
              rounded-3xl
              border
              border-gray-200
              shadow-lg
              p-6
              flex
              flex-col
              gap-5
            '>

              {/* TOP */}

              <div className='flex justify-between items-center'>

                <div>

                  <h2 className='text-2xl font-semibold text-[#081133]'>
                    AccountHub Dashboard
                  </h2>

                  <p className='text-sm text-gray-400 mt-1'>
                    Accounts & Security Monitor
                  </p>

                </div>

                <div className='flex items-center text-green-500 text-sm font-medium'>

                  <CircleSmall size={18} />

                  Active

                </div>

              </div>

              {/* REPORT BOX */}

              <div className='
                bg-[#eaf2ff]
                rounded-2xl
                p-4
                flex
                items-center
                gap-4
              '>

                <div className='
                  w-12
                  h-12
                  bg-white
                  rounded-xl
                  flex
                  items-center
                  justify-center
                '>

                  <File size={28} className='text-[#081133]' />

                </div>

                <div className='flex-1'>

                  <h2 className='text-lg font-semibold text-[#081133]'>
                    Security Report
                  </h2>

                  <p className='text-sm text-gray-500 mt-1'>
                    Risk Analysis Completed
                  </p>

                  <div className='
                    w-full
                    h-2
                    bg-purple-200
                    rounded-full
                    overflow-hidden
                    mt-3
                  '>

                    <div className='
                      h-full
                      w-[85%]
                      bg-purple-500
                      rounded-full
                    '></div>

                  </div>

                </div>

              </div>

              {/* FEATURE BOXES */}

              {
                features.map((item, index) => (

                  <div
                    key={index}
                    className='
                      bg-[#eaf2ff]
                      rounded-2xl
                      p-4
                      flex
                      items-center
                      gap-4
                    '
                  >

                    <div className='
                      w-12
                      h-12
                      bg-white
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      text-[#081133]
                    '>

                      {item.icon}

                    </div>

                    <h2 className='text-lg font-semibold text-[#081133]'>
                      {item.title}
                    </h2>

                  </div>

                ))
              }

            </div>

          </div>

        </div>

      </div>

      <Modal
        open={open}
        setOpen={setOpen}
      />

    </div>
  )
}

export default Hero