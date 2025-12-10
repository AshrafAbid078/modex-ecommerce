import React, { useContext } from 'react'
import { DataContext } from '../context/DataContext'
import { useNavigate } from 'react-router'

const Category = () => {
    const {categoryOnlyData} = useContext(DataContext)
    const navigate=useNavigate()
    // console.log(categoryOnlyData);

    
  return (
    <div className='bg-[#101829]'>
      <div className='max-w-7xl mx-auto flex gap-5 md:gap-1 flex-wrap justify-around items-center py-7 px-4'>
        {
            categoryOnlyData?.map((item,index)=>{

                return <div key={index}>
                    <button onClick={()=>{navigate(`/category/${item}`)}} className=' uppercase bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer'>{item}</button>
                </div>
            })
        }
      </div>
    </div>
  )
}

export default Category
