import React, { useContext} from 'react'
import { DataContext } from '../context/DataContext'

const FilterSection = ( {
    search , setSearch,category , setCategory ,priceRange , setPriceRange ,handleCategoryChange } ) => {
    const {data} = useContext(DataContext)
    const getUniqueCategory=(data,property)=>{
            let newVal = data?.map((curElem)=>{
                return curElem[property]
            })
            newVal = ['All',...new Set(newVal)]
            return newVal
        }
    const categoryOnlyData = getUniqueCategory(data,'category')
    

    


  return (
    <div className="bg-gray-100 mt-10 p-4 rounded-md h-max hidden md:block">
      <input
        type="text"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        value={search}
        placeholder="Search..."
        className="bg-white p-2 rounded-md border-gray-400 border-2 in"
      />

      {/* category */}

      <h1 className="mt-5 font-semibold text-xl">Category</h1>
      <div className="flex flex-col gap-2 mt-3">
        {categoryOnlyData?.map((item, index) => {
          return (
            <div key={index} className="flex gap-2">
              <input
                type="checkbox"
                name={item}
                checked={category === item}
                value={item}
                onChange={handleCategoryChange}
              />
              <button className=" cursor-pointer uppercase">{item}</button>
            </div>
          );
        })}
      </div>

      {/* price range */}
      <h1 className="mt-5 font-semibold text-xl">Price range</h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          Price range : ${priceRange[0]}-${priceRange[1]}
        </label>
        <input
          type="range"
          max={1000}
          value={priceRange[1]}
          onChange={(e) => {
            setPriceRange([priceRange[0], Number(e.target.value)]);
          }}
        />
      </div>

      <button className=" font-bold uppercase bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-400 cursor-pointer mx-auto block mt-5"
      onClick={()=>{
        setSearch('');
        setCategory('All');
        setPriceRange([0,1000]);
      }}
      >
        Filter
      </button>
    </div>
  );
}

export default FilterSection
