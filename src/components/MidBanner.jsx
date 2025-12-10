import React from 'react'
import banner from "../assets/banner1.jpg"

const MidBanner = () => {
  return (
    <div className='bg-gray-100 md:pt-20 md:pb-16'>
      <div className='relative max-w-7xl mx-auto md:rounded-2xl pt-28 bg-cover bg-center h-[550px] md:h-[600px]' style={{backgroundImage:`url(${banner})`,backgroundPosition:'center',backgroundAttachment:'fixed'}}>
        <div className=' absolute inset-0 bg-black/60 md:rounded-2xl bg-opacity-50 flex items-center justify-center '>
            <div className='text-center text-white px-4'>
                <h1 className=' text-3xl md:text-5xl lg:text-6xl font-bold mb-4'>Exclusive Deals on Fashion & Electronics</h1>
                <p className='text-lg md:text-xl mb-6'>Discover trendy outfits and cutting-edge gadgets crafted to elevate your lifestyle. Shop the latest fashion, smart devices, and everyday essentials effortlessly.</p>
                 <button className=' uppercase bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer'>Shop Now</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default MidBanner
