import React from 'react'

function About_Us() {
  return (

    <div className='min-h-screen bg-linear-to-b from-slate-100 to-blue-50 py-16 px-6'>

      <div className='max-w-6xl mx-auto text-center mb-14'>

        <h1 className='text-5xl md:text-6xl font-extrabold text-slate-800'>
          About AccDelete
        </h1>

        <p className='mt-5 text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed'>
          Helping users discover, manage, and remove unused online accounts
          safely and easily.
        </p>

      </div>

      <div className='max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-10 md:p-14 flex flex-col gap-12'>

        <section className='space-y-5'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Welcome to AccDelete
          </h2>

          <p className='text-lg text-gray-700 leading-9'>
            AccDelete is a smart account management platform designed to help
            users discover, manage, and delete online accounts connected to
            their email activity.
          </p>

          <p className='text-lg text-gray-700 leading-9'>
            Today, people create accounts on dozens of websites — learning
            platforms, shopping apps, social media, developer tools,
            subscriptions, and many more.
          </p>

          <p className='text-lg text-gray-700 leading-9'>
            Over time, most users forget where they signed up, leaving unused
            accounts, old subscriptions, and personal data spread across the
            internet.
          </p>

        </section>

        <section className='space-y-5'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Why We Built AccDelete
          </h2>

          <p className='text-lg text-gray-700'>
            Modern internet users often struggle with:
          </p>

          <ul className='list-disc ml-8 space-y-3 text-lg text-gray-700 marker:text-blue-600'>

            <li>Forgotten online accounts</li>
            <li>Unused subscriptions</li>
            <li>Privacy concerns</li>
            <li>Scattered digital identities</li>
            <li>Difficulty finding account deletion options</li>

          </ul>

          <p className='text-lg text-gray-700 leading-9'>
            Many websites make account deletion complicated or hidden.
            AccDelete simplifies this process and helps users maintain a safer
            and cleaner digital life.
          </p>

        </section>

        <section className='space-y-8'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Key Features
          </h2>

          <div className='grid md:grid-cols-2 gap-8'>

            <div className='bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition duration-300'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-3'>
                Smart Website Detection
              </h3>

              <p className='text-gray-700 leading-8'>
                Detects websites connected to your Gmail activity using secure
                Google OAuth integration.
              </p>

            </div>

            <div className='bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition duration-300'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-3'>
                Account Categorization
              </h3>

              <p className='text-gray-700 leading-8'>
                Automatically organizes detected websites into categories such
                as Education, Development, Shopping, AI Tools, Social Media,
                Finance, and more.
              </p>

            </div>

            <div className='bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition duration-300'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-3'>
                Status Tracking
              </h3>

              <p className='text-gray-700 leading-8'>
                Identifies whether accounts appear active or inactive based on
                recent email activity.
              </p>

            </div>

            <div className='bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition duration-300'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-3'>
                Delete Guide Assistance
              </h3>

              <p className='text-gray-700 leading-8'>
                Provides direct account deletion guides and official delete
                pages whenever available.
              </p>

            </div>

          </div>

        </section>

        <section className='space-y-5'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Security & Privacy
          </h2>

          <p className='text-lg text-gray-700'>
            User privacy is extremely important to us.
          </p>

          <ul className='list-disc ml-8 space-y-3 text-lg text-gray-700 marker:text-green-600'>

            <li>Uses secure Google OAuth authentication</li>
            <li>Does not store Gmail messages</li>
            <li>Only analyzes limited email metadata</li>
            <li>Never reads personal email content</li>
            <li>Focuses only on identifying connected services</li>

          </ul>

          <p className='text-lg text-gray-700 leading-9'>
            We believe users should always stay in control of their own data.
          </p>

        </section>

        <section className='space-y-6'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Technologies Used
          </h2>

          <div className='grid md:grid-cols-3 gap-8'>

            <div className='bg-blue-50 rounded-2xl p-6'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-4'>
                Frontend
              </h3>

              <ul className='space-y-2 text-lg text-gray-700'>
                <li>React.js</li>
                <li>Tailwind CSS</li>
                <li>React Router</li>
              </ul>

            </div>

            <div className='bg-blue-50 rounded-2xl p-6'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-4'>
                Backend
              </h3>

              <ul className='space-y-2 text-lg text-gray-700'>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>MongoDB</li>
                <li>Passport.js</li>
                <li>Google OAuth 2.0</li>
              </ul>

            </div>

            <div className='bg-blue-50 rounded-2xl p-6'>

              <h3 className='text-2xl font-semibold text-slate-800 mb-4'>
                APIs & Services
              </h3>

              <ul className='space-y-2 text-lg text-gray-700'>
                <li>Gmail API</li>
                <li>JustDeleteMe Integration</li>
                <li>Clearbit Logo API</li>
              </ul>

            </div>

          </div>

        </section>

        <section className='space-y-5'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Our Mission
          </h2>

          <p className='text-lg text-gray-700'>
            Our mission is to help users:
          </p>

          <ul className='list-disc ml-8 space-y-3 text-lg text-gray-700 marker:text-purple-600'>

            <li>Reduce digital clutter</li>
            <li>Improve online privacy</li>
            <li>Manage accounts easily</li>
            <li>Take control of their digital identity</li>

          </ul>

        </section>

        <section className='space-y-5'>

          <h2 className='text-3xl font-bold text-blue-700'>
            Future Plans
          </h2>

          <ul className='list-disc ml-8 space-y-3 text-lg text-gray-700 marker:text-orange-500'>

            <li>Subscription tracking</li>
            <li>One-click account cleanup</li>
            <li>Data breach alerts</li>
            <li>Password security analysis</li>
            <li>AI-based account recommendations</li>
            <li>Multi-email support</li>
            <li>Exportable account reports</li>

          </ul>

        </section>

        <section className='text-center border-t pt-10'>

          <h2 className='text-3xl font-bold text-slate-800'>
            Thank You
          </h2>

          <p className='mt-4 text-lg text-gray-700 leading-9 max-w-3xl mx-auto'>
            Thank you for using AccDelete. We are committed to building tools
            that make digital account management easier, safer, and smarter.
          </p>

        </section>

      </div>

    </div>

  )
}

export default About_Us