import React from 'react'

export const Navbar = () => {
  return (
    <div className='border-b flex justify-between items-center px-20 py-5 gap-10'>
        <h1 className='text-red-600 text-3xl font-semibold'>Netflix</h1>
        <ul className='hidden sm:hidden lg:flex'>
            <li className='text-2xl font-semibold pl-10'>Home</li>
            <li className='text-2xl font-semibold pl-10'>About</li>
            <li className='text-2xl font-semibold pl-10'>Contact</li>
            <li className='text-2xl font-semibold pl-10'>Services</li>
        </ul>
        <div className='flex gap-5'>
            <button className='border p-2 text-2xl rounded-xl mr-5'>Sign In</button>
            <button className='border p-2 text-2xl rounded-xl'>Log In</button>
        </div>
    </div>
  )
}

