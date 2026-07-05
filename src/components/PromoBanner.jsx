import React from "react";
import jbl from "../assets/images/jbl.png";

export const PromoBanner = () => {
  return (
    <div className="w-full bg-black rounded-lg text-white px-6 py-10 md:py-16 flex flex-col md:flex-row justify-between items-center">
      {/* Left Content */}
      <div className="flex-1 mb-8 md:mb-0">
        <p className="text-green-400 font-semibold mb-2">Categories</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
          Enhance Your <br /> Music Experience
        </h2>

        {/* Timer */}
        <div className="flex gap-4 mb-6">
          {[
            { label: "Hours", value: "23" },
            { label: "Days", value: "05" },
            { label: "Minutes", value: "59" },
            { label: "Seconds", value: "35" },
          ].map((item, i) => (
            <div key={i} className="bg-white text-black rounded-full px-4 py-2 text-center">
              <p className="font-bold text-lg">{item.value}</p>
              <p className="text-xs">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Button */}
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded font-medium">
          Buy Now!
        </button>
      </div>

      {/* Right Speaker Image */}
      <div className="flex-1 flex justify-center">
        <img
          src={jbl}// adjust to your actual path
          alt="JBL Speaker"
          className="w-full max-w-md object-contain"
        />
      </div>
    </div>
  );
};
