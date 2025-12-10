import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8">
        <h1 className="text-4xl font-bold text-center">About ModeX</h1>

        <p className="text-gray-700 text-lg">
          Welcome to <span className="font-semibold text-red-600">ModeX</span>,
          your trusted destination for both modern fashion and the latest
          electronic gadgets. From stylish clothing to cutting-edge devices—we
          bring quality, affordability, and convenience together in one place.
        </p>

        {/* Mission */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Mission</h2>
          <p className="text-gray-700 text-base">
            Our mission is simple—provide premium clothing and tech products at
            prices everyone can enjoy. We aim to deliver a smooth shopping
            experience with trusted quality, fast delivery, and excellent
            customer support.
          </p>
        </div>

        {/* Why Choose */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Why Choose ModeX?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Trendy fashion wear and premium electronics under one platform</li>
            <li>High-quality products from reliable and verified suppliers</li>
            <li>Fast, safe, and affordable delivery service</li>
            <li>Friendly customer support whenever you need help</li>
            <li>Easy returns & fully hassle-free shopping experience</li>
          </ul>
        </div>

        {/* Vision */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Vision</h2>
          <p className="text-gray-700 text-base">
            We dream of building a platform where fashion lovers and tech
            enthusiasts find everything they want in one seamless marketplace.
            ModeX is focused on growing with your needs—bringing better quality,
            more variety, and smarter solutions every day.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <h3 className="text-xl font-semibold text-red-600 mb-2">
            Join the ModeX Family
          </h3>
          <p className="text-gray-700 mb-4">
            Whether you're looking for the perfect outfit or the next gadget,
            ModeX brings you the best choices—all in one place.
          </p>
          <Link to={"/products"}>
            <button className="bg-red-500 text-white px-6 py-2 rounded-xl hover:bg-red-400 transition duration-300 cursor-pointer">
              Start Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
