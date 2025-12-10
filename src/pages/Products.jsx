import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import loading from "../assets/loading2.webm";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import notfound from "../assets/notfound.json";
import Lottie from "lottie-react";
import MobileFilter from "../components/MobileFilter";

const Products = () => {
  const { data, fetchProducts } = useContext(DataContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);
  useEffect(() => {
    fetchProducts();
    window.scrollTo(0, 0);
  }, []);
  // console.log(data);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };
  const filterProduct = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category) &&
      item.price >= priceRange[0] &&
      item.price <= priceRange[1]
  );
  const pageHandler = (selectPage) => {
    setPage(selectPage);
    window.scrollTo(0,0);
  };
  const pageNumber = Math.ceil(filterProduct?.length / 8);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10 ">
        <MobileFilter
          openFilter={openFilter}
          setOpenFilter={setOpenFilter}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          handleCategoryChange={handleCategoryChange}
        />
        {data?.length > 0 ? (
          <div>
            <div className="flex gap-8">
              <FilterSection
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                handleCategoryChange={handleCategoryChange}
              />

              {filterProduct?.length > 0 ? (
                <div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4  md:gap-7 mt-10">
                    {filterProduct
                      ?.slice(page * 8 - 8, page * 8)
                      ?.map((product, index) => {
                        return <ProductCard key={index} product={product} />;
                      })}
                  </div>
                  <Pagination
                    pageHandler={pageHandler}
                    page={page}
                    pageNumber={pageNumber}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center md:h-[600px] md:w-[900px] mt-10">
                  <Lottie animationData={notfound} className="w-[500px]" />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h=[400px]">
            <video muted autoPlay loop>
              <source src={loading} type="video/webm" />
            </video>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
