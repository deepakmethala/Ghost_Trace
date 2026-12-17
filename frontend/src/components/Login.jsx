import { useState } from 'react'
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {

    e.preventDefault();

    try {

      setLoading(true);

      await axios.post(

        "http://localhost:5000/api/v1/user/login/",

        { email, password },

        { withCredentials: true }

      );

      setLoading(false);

      navigate('/');

    } catch (error) {

      console.log("ERROR IN LOGIN : ", error);

      setLoading(false);

    }

  }

  return (

    <div className='min-h-screen flex items-center justify-center bg-gray-100 transition-all duration-500'>

      <div
        className='
        w-[600px]
        bg-white
        border
        rounded-3xl
        shadow-2xl
        p-12
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-black/30
        hover:scale-[1.02]
        animate-[bounce_0.5s_ease_1]
      '
      >

        {/* Heading */}

        <h1 className='text-5xl font-serif font-bold text-center mb-14 text-gray-800'>

          Login

        </h1>

        {/* Form */}

        <form
          onSubmit={handleLogin}
          className='flex flex-col gap-8'
        >

          {/* Email */}

          <div className='flex items-center justify-between gap-6'>

            <label
              htmlFor="email"
              className='w-32 text-2xl font-serif font-semibold text-gray-700'
            >

              Email :

            </label>

            <input
              type="email"
              id="email"
              value={email}
              placeholder='Enter Email'
              onChange={(e) => setEmail(e.target.value)}
              className='
              w-[330px]
              border-2
              rounded-xl
              px-4
              py-3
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
              className='w-34 text-2xl font-serif font-semibold text-gray-700'
            >

              Password :

            </label>

            <input
              type="password"
              id="password"
              value={password}
              placeholder='Enter Password'
              onChange={(e) => setPassword(e.target.value)}
              className='
              w-[330px]
              border-2
              rounded-xl
              px-4
              py-3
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

          {/* Login Button */}

          <button
            type="submit"
            className='
            mt-6
            border-2
            rounded-2xl
            py-3
            text-2xl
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

            {
              loading
                ? "Logging In..."
                : "Login"
            }

          </button>

          {/* Register Link */}

          <Link to="/register">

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

              Didn't Sign Up ? Register

            </h2>

          </Link>

        </form>

      </div>

    </div>

  )

}

export default Login