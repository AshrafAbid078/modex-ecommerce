import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import loading from "../assets/loading2.webm";
import Breadcums from "./Breadcums";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const SingleProductPage = () => {
  const { id } = useParams(); // id as string from route
  const productId = Number(id) || null;

  const [singleProduct, setSingleProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const getSingleProduct = async () => {
    if (!productId) return;
    try {
      const res = await axios.get(
        `https://fakestoreapi.com/products/${productId}`
      );
      setSingleProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };
//   console.log(singleProduct);
  

  useEffect(() => {
    getSingleProduct();
  }, [productId]);

  // safe calculations (if discount doesn't exist, assume 0)
  const price = singleProduct?.price ?? 0;
  const discount = 5;
  const OriginalPrice =
    price > 0 ? Math.round(price + (price * discount) / 100) : null;

  if (!singleProduct) {
    return (
      <div className="flex items-center justify-center h-screen">
        <video muted autoPlay loop>
          <source src={loading} type="video/webm" />
        </video>
      </div>
    );
  }

  return (
    <div className="px-4 pb-4 md:px-0">
      <Breadcums title={singleProduct.title} />
      <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* product image */}
        <div className="w-[350px]">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
            className="rounded-2xl w-full object-cover"
          />
        </div>

        {/* product details */}
        <div className="flex flex-col gap-3">
          <h1 className="md:text-3xl text-xl font-bold text-gray-800">
            {singleProduct.title}
          </h1>

          <div className="text-gray-700">
             {singleProduct.category?.toUpperCase() }
          </div>

          <p className="text-xl text-red-500 font-bold">
            ${Math.round(singleProduct.price)}{" "}
            {OriginalPrice !== null && (
              <span className="line-through text-gray-700">
                ${OriginalPrice}
              </span>
            )}{" "}
            {discount > 0 && (
              <span className="bg-red-500 text-white px-4 py-2 rounded-full">
                {discount}% discount
              </span>
            )}
          </p>

          <p className="text-gray-600 text-xl">{singleProduct.description}</p>

          {/* quantity selector */}
          <div className="flex items-center gap-4">
            <label className="text-md font-semibold text-gray-700">Quantity:</label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) =>
                setQty(Math.max(1, Number(e.target.value)))
              }
              className="w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={() => addToCart(singleProduct)}
              className="px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md items-center cursor-pointer"
            >
              <IoCartOutline className="w-6 h-6" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
