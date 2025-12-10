import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { useNavigate } from "react-router";
import { useUser } from "@clerk/clerk-react";
import emptyCart from "../assets/empty-cart.png"

const Carts = ({ location }) => {
  const { cartItem , updateQuantity,deleteItem } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  const totalPrice = cartItem.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);



  // form state so inputs are editable
  const [form, setForm] = useState({
    fullName: user?.fullName ?? "",
    address: "",
    state: "",
    postcode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    if (
      location &&
      !form.address &&
      !form.state &&
      !form.postcode &&
      !form.country
    ) {
      setForm((f) => ({
        ...f,
        address: location.county ?? location.address ?? "",
        state: location.state ?? "",
        postcode: location.postcode ?? "",
        country: location.country ?? "",
      }));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="mt-10 max-w-6xl mx-auto mb-6 px-4 md:px-0">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">My Cart ({cartItem.length})</h1>
          <div>
            {" "}
            <div className="mt-10">
              {" "}
              {cartItem.map((item, index) => {
                const p = item;
                return (
                  <div
                    key={index}
                    className="bg-gray-100 p-5 rounded-md flex items-center justify-between mt-3 w-full"
                  >
                    {" "}
                    <div className="flex items-center md:gap-4 gap-3">
                      {" "}
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-20 h-20 rounded-full"
                      />{" "}
                      <div >
                        {" "}
                        <h1 className=" md:w-[300px] md:line-clamp-2 line-clamp-3 ">
                          {p.title}
                        </h1>{" "}
                        <p className="text-red-500 font-semibold text-lg">
                          {" "}
                          ${Math.round(p.price)}{" "}
                        </p>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="bg-red-500 text-white flex md:gap-3 gap-2 p-2 mr-2 rounded-md font-bold text-xl">
                      {" "}
                      <button className=" cursor-pointer" onClick={()=>{updateQuantity(cartItem,item.id,'decrease')}}>-</button>{" "}
                      <span>{item.quantity}</span>{" "}
                      <button className=" cursor-pointer" onClick={()=>{updateQuantity(cartItem,item.id,'increase')}}>+</button>{" "}
                    </div>{" "}
                    <span className="md:p-2 p-3 rounded-full hover:bg-white/60 hover:shadow-2xl transition-all" onClick={()=>{deleteItem(item.id)}}>
                      {" "}
                      <FaRegTrashAlt className="text-red-500 text-2xl cursor-pointer" />{" "}
                    </span>{" "}
                  </div>
                );
              })}{" "}
            </div>{" "}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
            <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
              <h1 className="text-gray-800 font-bold text-xl">Delivery Info</h1>

              <div className="flex flex-col space-y-1">
                <label>Full Name</label>
                <input
                  name="fullName"
                  type="text"
                  placeholder="Enter your name"
                  className="p-2 rounded-md"
                  value={form.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label>Address</label>
                <input
                  name="address"
                  type="text"
                  placeholder="Enter your address"
                  className="p-2 rounded-md"
                  value={form.address}
                  onChange={handleChange}
                />
              </div>

              <div className="flex w-full gap-5">
                <div className="flex flex-col space-y-1 w-full">
                  <label>State</label>
                  <input
                    name="state"
                    type="text"
                    placeholder="Enter your state"
                    className="p-2 rounded-md w-full"
                    value={form.state}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label>PostCode</label>
                  <input
                    name="postcode"
                    type="text"
                    placeholder="Enter your postcode"
                    className="p-2 rounded-md w-full"
                    value={form.postcode}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex w-full gap-5">
                <div className="flex flex-col space-y-1 w-full">
                  <label>Country</label>
                  <input
                    name="country"
                    type="text"
                    placeholder="Enter your country"
                    className="p-2 rounded-md w-full"
                    value={form.country}
                    onChange={handleChange}
                  />
                </div>
                <div className="flex flex-col space-y-1 w-full">
                  <label>Phone No</label>
                  <input
                    name="phone"
                    type="text"
                    placeholder="Enter your Number"
                    className="p-2 rounded-md w-full"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button className="bg-red-500 text-white px-3 py-1 rounded-md mt-3 cursor-pointer mx-auto block">
                Submit
              </button>
            </div>

            <div className="bg-white border border-gray-100 shadow-xl rounded-md p-7 mt-4 space-y-2 h-max">
              {" "}
              <h1 className="text-gray-800 font-bold text-xl">
                Bill details
              </h1>{" "}
              <div className="flex justify-between items-center">
                {" "}
                <h1 className="flex gap-1 items-center text-gray-700">
                  <span>
                    <LuNotebookText />
                  </span>
                  Items total
                </h1>{" "}
                <p>${Math.round(totalPrice)}</p>{" "}
              </div>{" "}
              <div className="flex justify-between items-center">
                {" "}
                <h1 className="flex gap-1 items-center text-gray-700">
                  <span>
                    <MdDeliveryDining />
                  </span>
                  Delivery Charge
                </h1>{" "}
                <p className="text-red-500 font-semibold">
                  <span className="text-gray-600 line-through">$25</span> FREE
                </p>{" "}
              </div>
              <div className="flex justify-between items-center">
                {" "}
                <h1 className="flex gap-1 items-center text-gray-700">
                  <span>
                    <GiShoppingBag />
                  </span>
                  Handling Charge
                </h1>{" "}
                <p className="text-red-500 font-semibold">$2</p>{" "}
              </div>{" "}
              <hr className="text-gray-200 mt-2" />{" "}
              <div className="flex justify-between items-center">
                {" "}
                <h1 className="font-semibold text-lg">Grand total</h1>{" "}
                <p className="font-semibold text-lg">${Math.round((totalPrice + 2))}</p>{" "}
              </div>{" "}
              <div>
                {" "}
                <h1 className="font-semibold text-gray-700 mb-3 mt-7">
                  Apply Promo Code
                </h1>{" "}
                <div className="flex gap-3">
                  {" "}
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="p-2 rounded-md w-full"
                  />{" "}
                  <button className="bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md">
                    Apply
                  </button>{" "}
                </div>{" "}
              </div>{" "}
              <button className="bg-red-500 text-white px-3 py-2 rounded-md mx-auto block cursor-pointer mt-3">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className='flex flex-col gap-3 justify-center items-center h-[600px]'>
          <h1 className='text-red-500/80 font-bold text-5xl text-muted'>Oh no! Your cart is empty</h1>
          <img src={emptyCart} alt="" className='w-[400px]'/>
          <button onClick={()=>navigate('/products')} className='bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer '>Continue Shopping</button>
        </div>
      )}
    </div>
  );
};

export default Carts;
