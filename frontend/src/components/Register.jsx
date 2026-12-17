import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {

  const [details, setDetails] = useState({
    fullName: "",
    email: "",
    password: "",
    phoneNo: ""
  })

  const navigate = useNavigate();

  const handleChange = (e) => {

    setDetails((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

  };

  const onSubmits = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/api/v1/user/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(details),
        }
      );

      const data = await response.json();

      console.log("RESPONSE :", data);

      navigate('/');

    } catch (error) {

      console.log("ERROR :", error);

    }

  };

  return (

    <div className='min-h-screen flex items-center justify-center bg-black/20 transition-all duration-500'>

      <div
        className='
        w-150
        bg-white
        shadow-2xl
        rounded-3xl
        border
        p-12
        transition-all
        duration-300
        hover:shadow-black/30
        hover:scale-[1.02]
        animate-[bounce_0.5s_ease_1]
      '
      >

        <h1 className='text-4xl font-serif text-center mb-10 font-bold text-gray-800'>

          Registration Form

        </h1>

        <form
          onSubmit={onSubmits}
          className='flex flex-col gap-7'
        >

          {/* Full Name */}

          <div className='flex items-center justify-between gap-6'>

            <label
              htmlFor="name"
              className='text-xl font-serif font-semibold text-gray-700'
            >
              Full Name :
            </label>

            <input
              type="text"
              id="name"
              name="fullName"
              value={details.fullName}
              onChange={handleChange}
              placeholder='Enter Full Name'
              className='
              w-[320px]
              h-11
              border-2
              rounded-xl
              px-4
              py-2
              text-lg
              outline-none
              transition-all
              duration-200
              focus:border-black
              focus:scale-105
              focus:shadow-lg
            '
            />

          </div>

          {/* Email */}

          <div className='flex items-center justify-between gap-6'>

            <label
              htmlFor="email"
              className='text-xl font-serif font-semibold text-gray-700'
            >
              Email :
            </label>

            <input
              type="email"
              id="email"
              name="email"
              value={details.email}
              onChange={handleChange}
              placeholder='Enter Email'
              className='
              w-[320px]
              h-11
              border-2
              rounded-xl
              px-4
              py-2
              text-lg
              outline-none
              transition-all
              duration-200
              focus:border-black
              focus:scale-105
              focus:shadow-lg
            '
            />

          </div>

          {/* Password */}

          <div className='flex items-center justify-between gap-6'>

            <label
              htmlFor="password"
              className='text-xl font-serif font-semibold text-gray-700'
            >
              Password :
            </label>

            <input
              type="password"
              id="password"
              name="password"
              value={details.password}
              onChange={handleChange}
              placeholder='Enter Password'
              className='
              w-[320px]
              h-11
              border-2
              rounded-xl
              px-4
              py-2
              text-lg
              outline-none
              transition-all
              duration-200
              focus:border-black
              focus:scale-105
              focus:shadow-lg
            '
            />

          </div>

          {/* Phone Number */}

          <div className='flex items-center justify-between gap-6'>

            <label
              htmlFor="phoneno"
              className='text-xl font-serif font-semibold text-gray-700'
            >
              Phone No :
            </label>

            <input
              type="number"
              id="phoneno"
              name="phoneNo"
              value={details.phoneNo}
              onChange={handleChange}
              placeholder='Enter Phone Number'
              className='
              w-[320px]
              h-11
              border-2
              rounded-xl
              px-4
              py-2
              text-lg
              outline-none
              transition-all
              duration-200
              focus:border-black
              focus:scale-105
              focus:shadow-lg
            '
            />

          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className='
            mt-5
            border-2
            rounded-2xl
            py-3
            text-xl
            font-serif
            font-semibold
            transition-all
            duration-300
            hover:bg-black
            hover:text-white
            hover:scale-105
            hover:shadow-xl
            active:scale-95
            cursor-pointer
          '
          >

            Submit

          </button>

          {/* Login Link */}

          <Link to="/login">

            <h2
              className='
              font-bold
              text-center
              text-gray-600
              transition-all
              duration-200
              hover:text-black
              hover:scale-105
            '
            >

              Already Registered ? Login

            </h2>

          </Link>

        </form>

      </div>

    </div>

  )

}

export default Register