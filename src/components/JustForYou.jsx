import React from "react";
import { FaCartPlus, FaEye } from "react-icons/fa";

const sampleData = [
  {
    id: 1,
    title: "ASUS FHD Gaming Laptop",
    image: "/images/products/laptop.png",
    price: 960,
    oldPrice: 1160,
    discount: "-35%",
    rating: 4.5,
  },
  {
    id: 2,
    title: "IPS LCD Gaming Monitor",
    image: "/images/products/monitor.png",
    price: 1160,
    rating: 4.5,
  },
  {
    id: 3,
    title: "HAVIT HV-G92 Gamepad",
    image: "/images/products/gamepad.png",
    price: 560,
    label: "NEW",
    rating: 4.5,
  },
  {
    id: 4,
    title: "AK-900 Wired Keyboard",
    image: "/images/products/keyboard.png",
    price: 200,
    rating: 4.5,
  },
];

export const JustForYou = () => {
  return (
   <div className="mt-16 px-4 md:px-8 mb-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-6 bg-red-500 rounded"></div>
          <h2 className="text-xl font-semibold">Just For You</h2>
        </div>
        <button className="border border-gray-800 px-4 py-1 rounded">See All</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {sampleData.map((item) => (
          <div key={item.id} className="bg-white shadow p-4 relative group">
            {/* Discount or NEW label */}
            {item.discount && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                {item.discount}
              </span>
            )}
            {item.label && (
              <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                {item.label}
              </span>
            )}

            {/* View Icon */}
            <FaEye className="absolute top-2 right-2 text-gray-600 cursor-pointer" />

            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-contain mb-4"
            />

            {/* Add to cart */}
            <button className="bg-black text-white w-full py-2 text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition">
              <FaCartPlus /> Add To Cart
            </button>

            {/* Title */}
            <p className="mt-2 font-medium">{item.title}</p>

            {/* Price */}
            <div className="flex gap-2 mt-1 text-sm">
              <span className="text-red-500 font-semibold">${item.price}</span>
              {item.oldPrice && (
                <span className="line-through text-gray-500">${item.oldPrice}</span>
              )}
            </div>

            {/* Rating */}
            <div className="text-yellow-500 text-sm mt-1 flex gap-1">
              {"★★★★★"}
              <span className="text-gray-500">({Math.floor(Math.random() * 100 + 50)})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
