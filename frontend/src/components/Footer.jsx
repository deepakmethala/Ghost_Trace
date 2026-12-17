import React from 'react'

function Footer() {
    return (

        <footer className='bg-[#081133] text-white py-10 px-8 mt-10'>

            <div className='max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-start'>

                <div>

                    <img
                        className='w-44 p-0'
                        
                        src="/logo.png"
                        alt="logo"
                    />

                    <p className='text-gray-300 leading-relaxed'>
                        AccountHub helps users manage, track and analyze
                        online accounts securely with smart risk analysis
                        and account monitoring.
                    </p>

                </div>


                <div className='flex flex-col gap-3'>

                    <h2 className='text-2xl font-semibold'>
                        Quick Links
                    </h2>

                    <a
                        href="/"
                        className='hover:text-blue-400 transition'
                    >
                        Home
                    </a>

                    <a
                        href="/about"
                        className='hover:text-blue-400 transition'
                    >
                        About Us
                    </a>

                    <a
                        href="/contact"
                        className='hover:text-blue-400 transition'
                    >
                        Contact Us
                    </a>

                </div>


                <div className='flex flex-col gap-3'>

                    <h2 className='text-2xl font-semibold'>
                        Contact
                    </h2>

                    <p className='text-gray-300'>
                        Email: support@accounthub.com
                    </p>

                    <p className='text-gray-300'>
                        Location: India
                    </p>

                    <p className='text-gray-300'>
                        Secure Account Management Platform
                    </p>

                </div>

            </div>


            <div className='border-t border-gray-700 mt-8 pt-5 text-center text-gray-400'>

                © 2026 AccountHub. All Rights Reserved.

            </div>

        </footer>
    )
}

export default Footer