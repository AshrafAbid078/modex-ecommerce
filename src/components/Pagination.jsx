import React from 'react'
const getPages = (current, total) =>{
    const pages = [];
    if(total <= 5){
        for (let i =1; i <= total; i++){
            pages.push(i)
        }
    }else {
        if(current <= 3) {
            pages.push(1,2,3,'...', total)
        } else if (current >= total-2){
            pages.push(1,'...', total-2, total-1, total)
        } else {
            pages.push(1, '...', current-1, current, current+1, '...', total)
        }
    }
    return pages;
}

const Pagination = ({pageHandler,page, pageNumber }) => {
  return (
    <div className='mt-10  flex justify-center gap-7'>
        <button disabled={page === 1} className={` ${page === 1 ?'bg-red-400':'bg-red-500'}   uppercase text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer`}
        onClick={()=>{
            pageHandler(page-1)
        }}
        >Prev</button>
        {
            getPages(page,pageNumber)?.map((item,index)=>{
                return (
                    <span key={index} onClick={()=>{
                        typeof item ==="number"&&pageHandler(item)
                    }} className={` cursor-pointer ${item===page ? "font-bold text-red-600" : ""}`}>
                        {item}
                    </span>
                )
            })
        }
        <button disabled={page === pageNumber} className={` ${page === pageNumber ?'bg-red-400':'bg-red-500'}   uppercase text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer`}
        onClick={()=>{
            pageHandler(page+1)
        }}>Next</button>
    </div>
  )
}

export default Pagination
