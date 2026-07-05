import React from "react";
import { FaCamera, FaHeadphones, FaGamepad } from "react-icons/fa";
import { MdPhoneIphone, MdComputer, MdWatch } from "react-icons/md";

const categories = [
  { name: "Phones", icon: <MdPhoneIphone size={24} /> },
  { name: "Computers", icon: <MdComputer size={24} /> },
  { name: "SmartWatch", icon: <MdWatch size={24} /> },
  { name: "Camera", icon: <FaCamera size={24} />, active: true },
  { name: "HeadPhones", icon: <FaHeadphones size={24} /> },
  { name: "Gaming", icon: <FaGamepad size={24} /> },
];

export const CategorySlider = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Browse By Category</h2>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center border px-4 py-6 rounded-lg cursor-pointer ${
              cat.active ? "bg-red-500 text-white" : "bg-white"
            }`}
          >
            <div className="mb-2">{cat.icon}</div>
            <span className="text-sm font-medium">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

