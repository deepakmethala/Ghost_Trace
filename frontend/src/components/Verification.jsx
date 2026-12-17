import React from 'react'

import {
  CheckCircle2,
  XCircle,
  Zap,
  Gauge,
  Database
} from 'lucide-react'

function Verification() {

  return (

    <div className='w-full bg-white py-16'>

      <div className='max-w-7xl mx-auto px-6 md:px-10'>

        {/* HEADING */}
        <div className='text-center mb-16'>

          <h1 className='text-4xl md:text-5xl font-bold text-[#081133] mb-5'>

            Why Use Our Platform?

          </h1>

          <p className='text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed'>

            Discover websites where your accounts exist,
            manage your digital footprint, and improve
            online privacy with intelligent automation.

          </p>

        </div>

        {/* GRID */}
        <div className='grid lg:grid-cols-2 gap-8'>

          {/* LEFT CARD */}
          <div className='bg-red-50 border border-red-200 rounded-3xl p-8'>

            <h2 className='text-3xl font-bold mb-10 text-[#081133]'>

              Traditional Account Management

            </h2>

            <div className='space-y-8'>

              {/* ITEM */}
              <div className='flex gap-4'>

                <XCircle className='text-red-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Forgotten Accounts
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Users forget websites where accounts
                    were created years ago.
                  </p>

                </div>

              </div>

              {/* ITEM */}
              <div className='flex gap-4'>

                <XCircle className='text-red-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Difficult Deletion
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Finding account deletion settings
                    is difficult on many platforms.
                  </p>

                </div>

              </div>

              {/* ITEM */}
              <div className='flex gap-4'>

                <XCircle className='text-red-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Privacy Risks
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Old inactive accounts can expose
                    sensitive information.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CARD */}
          <div className='bg-green-50 border border-green-200 rounded-3xl p-8'>

            <div className='flex items-center gap-3 mb-10 flex-wrap'>

              <h2 className='text-3xl font-bold text-[#081133]'>

                Smart AI Solution

              </h2>

              <span className='bg-green-500 text-white px-4 py-1 rounded-full text-sm'>

                Recommended

              </span>

            </div>

            <div className='space-y-8'>

              {/* ITEM */}
              <div className='flex gap-4'>

                <CheckCircle2 className='text-green-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Automatic Detection
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Detect websites linked with your
                    email or username instantly.
                  </p>

                </div>

              </div>

              {/* ITEM */}
              <div className='flex gap-4'>

                <CheckCircle2 className='text-green-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Faster Cleanup
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Easily access account deletion
                    and privacy controls.
                  </p>

                </div>

              </div>

              {/* ITEM */}
              <div className='flex gap-4'>

                <CheckCircle2 className='text-green-500 min-w-fit' />

                <div>

                  <h3 className='text-xl font-semibold text-[#081133]'>
                    Better Privacy
                  </h3>

                  <p className='text-gray-500 mt-2 leading-relaxed'>
                    Reduce inactive accounts and
                    improve online security.
                  </p>

                </div>

              </div>

            </div>

            {/* BOTTOM */}
            <div className='border-t mt-12 pt-8 flex justify-around'>

              <div className='text-center'>

                <Zap className='mx-auto text-green-500' />

                <p className='mt-2 text-sm'>
                  Fast Detection
                </p>

              </div>

              <div className='text-center'>

                <Gauge className='mx-auto text-green-500' />

                <p className='mt-2 text-sm'>
                  Smart Tracking
                </p>

              </div>

              <div className='text-center'>

                <Database className='mx-auto text-green-500' />

                <p className='mt-2 text-sm'>
                  Secure Data
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Verification