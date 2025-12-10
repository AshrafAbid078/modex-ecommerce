import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { Navigate, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  // console.log(product);
  const navigage = useNavigate()
  const {addToCart} = useCart()

  return (
    <div
      className="border rounded-2xl p-3 shadow-sm hover:shadow-xl transition h-[400px] flex flex-col justify-between" 
    >
      <img
        src={product.image} alt={product.title}
        className="bg-gray-100 aspect-square object-contain rounded-xl"onClick={()=>{
        navigage(`/products/${product.id}`)
      }}
      />

      <h1 className="font-semibold line-clamp-2">{product.title}</h1>

      <p className="font-bold text-lg text-gray-800">${Math.round(product.price)}</p>

      <button
        className="uppercase bg-red-500 text-white py-2 rounded-md hover:bg-red-400 flex items-center justify-center gap-1 font-semibold cursor-pointer"
        onClick={()=>{
          addToCart(product)
        }}
      >
        <IoCartOutline />
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;
