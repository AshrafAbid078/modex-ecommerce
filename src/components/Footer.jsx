import React from 'react'
import { Link } from 'react-router-dom'
// import Logo from '../assets/Logo.png'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-200 py-10'>
      <div className='max-w-7xl mx-auto px-4 md:flex md:justify-between'>
        {/*  info */}
        <div className='mb-6 md:mb-0'>
            <Link to='/'>
              <h1 className='text-red-500 text-2xl font-bold'>ModeX</h1>
            </Link>
            <p className='mt-2 text-sm'>Style Meets Innovation—All in One Place.</p>
            <p className='mt-2 text-sm'>123 ModeX Ltd, Savar City Market, Savar</p>
            <p className='text-sm'>Email: support@modex.com</p>
            <p className='text-sm'>Phone: (+880) 1324-302901 </p>
        </div>
        {/* customer service link */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl font-semibold'>Customer Service</h3>
            <ul className='mt-2 text-sm space-y-2'>
                <li className=' cursor-pointer'>Contact Us</li>
                <li className=' cursor-pointer'>Shipping & Returns</li>
                <li className=' cursor-pointer'>FAQs</li>
                <li className=' cursor-pointer'>Order Tracking</li>
                <li className=' cursor-pointer'>Size Guide</li>
            </ul>
        </div>
        {/* social media links */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl font-semibold'>Follow Us</h3>
            <div className='flex space-x-4 mt-2'>
                <FaFacebook/>
                <FaInstagram/>
                <FaTwitterSquare/>
                <FaPinterest/>
            </div>
        </div>
        {/* newsletter subscription */}
        <div>
            <h3 className='text-xl font-semibold'>Stay in the Loop</h3>
            <p className='mt-2 text-sm'>Subscribe to get special offers, free giveaways, and more</p>
            <form action="" className='mt-4 flex'>
                <input 
                type="email" 
                placeholder='Your email address'
                className='foot w-full p-2 rounded-l-md  text-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500'
                />
                <button onClick={(e)=>{e.preventDefault(),e.value = ' ' }} type='submit' className='bg-red-600 text-white px-4 rounded-r-md hover:bg-red-700'>Subscribe</button>
            </form>
        </div>
      </div>
      {/* bottom section */}
      <div className='mt-6 border-t border-gray-700 pt-4 text-center text-sm'>
        <p>&copy; {new Date().getFullYear()} <span className='text-red-500'>ModeX</span>. All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer