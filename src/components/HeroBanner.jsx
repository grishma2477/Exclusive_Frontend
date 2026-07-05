import React from "react";
import iphone from "../assets/images/iphone.png"

export const HeroBanner = () => {
  return (
    <div className="flex-1 w-full bg-black text-white p-8 rounded-lg relative">
      <p className="text-sm mb-2">iPhone 14 Series</p>
      <h1 className="text-3xl font-bold leading-tight mb-4">
        Up to 10% off <br /> Voucher
      </h1>
      <button className="border-b border-white font-semibold hover:opacity-70">
        Shop Now →
      </button>

      {/* Background image */}
      <img
        src={iphone} // Replace with your image path
        alt="iPhone"
        className="absolute top-0 right-0 w-1/2 h-full object-contain hidden md:block"
      />

      {/* Dots for slider (static for now) */}
      <div className="absolute bottom-4 left-8 flex space-x-2">
        {[0, 1, 2, 3, 4].map((dot, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === 2 ? "bg-red-500" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};


