import { useContext, useEffect } from "react";
import { DataContext } from "../context/DataContext";
import Slider from "react-slick";
import Category from "./Category";
import { useNavigate } from "react-router";

const Carousel = () => {
  const { data, fetchProducts } = useContext(DataContext);
  const navigate = useNavigate()
  useEffect(() => {
    fetchProducts();
  }, []);
  // console.log(data);
  



  var settings = {
    dots: true,
    autoplay:true,
    autoplaySpeed:2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover:false,
  };

  return (
    <>
      <Slider {...settings}>
        {
            data?.slice(0,7)?.map((item ,index)=>{
                return <div key={index} className=" bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 justify-between h-[600px] items-center px-4 my-10 md:my-0">
                        <div className="md:space-y-6 space-y-2">
                            <h3 className="text-red-500 font-semibold font-sans text-sm"> Discover the Best Deals from Our 150+ Product Collection.</h3>
                            <h1 className="text-xl md:text-4xl font-bold uppercase line-clamp-2 md:line-clamp-3 text-white md:w-[500px] ">{item.title}</h1>
                            <p className="md:w-[500px] line-clamp-3 text-gray-400 pr-5 md:pr-7">{item.description}</p>
                            <button className="bg-red-500 py-1 px-3 text-white rounded-md cursor-pointer mt-2 hover:bg-red-400 " onClick={()=>navigate('/products')}  >Shop now</button>
                        </div>
                        <div>
                            <img src={item.image} alt={item.title} className=" rounded-full md:w-[400px] w-[300px] hover:scale-105 transition-all shadow-2xl shadow-red-400" />
                        </div>
                    </div>
                </div>
            })
        }
      </Slider>
      <Category/>
    </>
  );
};

export default Carousel;
