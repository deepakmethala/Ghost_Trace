import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Verification from '../components/Verification'
import Footer from '../components/Footer'

function Homepage() {

  return (

    <div className='w-full min-h-screen overflow-x-hidden bg-[#0f193f]'>

      <Navbar />

      <Hero />

      <Verification />

      <Footer/>

    </div>
  )
}

export default Homepage