import React from 'react'

export const Footer = () => {
  return (
    <div className='border-t grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-20 py-10'>
        <div>
            <h1 className='text-red-500 font-semibold text-4xl'>Netflix</h1>
        </div>
        <div>
            <h3 className='text-2xl font-semibold'>EXPLORE</h3>
            <ul className='mt-2'>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Help Centre</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Account</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Ways To Watch</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Only on Netflix</li>
            </ul>
        </div>
        <div>
            <h3 className='text-2xl font-semibold'>LEGAL</h3>
            <ul className='mt-2'>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Cookie Preferences</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Privacy Policy</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Terms of Use</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Gift Card Terms</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Legal Notices</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Corporate Information</li>
            </ul>
        </div>
        <div>
            <h3 className='text-2xl font-semibold'>SERVICE</h3>
            <ul className='mt-2'>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>FAQ</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Speed Test</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Contact Us</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Jobs</li>
                <li className='text-gray-500 text-[1.1rem] cursor-pointer'>Media Center</li>
            </ul>
        </div>
    </div>
  )
}
