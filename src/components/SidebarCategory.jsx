import React from "react";
import { FaChevronRight } from "react-icons/fa";

const categories = [
  { name: "Woman’s Fashion", hasArrow: true },
  { name: "Men’s Fashion", hasArrow: true },
  { name: "Electronics" },
  { name: "Home & Lifestyle" },
  { name: "Medicine" },
  { name: "Sports & Outdoor" },
  { name: "Baby’s & Toys" },
  { name: "Groceries & Pets" },
  { name: "Health & Beauty" },
];

export const SidebarCategory = () => {
  return (
    <div className="w-full md:w-64 bg-white border-r px-4 py-6 space-y-4">
      {categories.map((cat, idx) => (
        <div
          key={idx}
          className="flex justify-between items-center text-gray-800 hover:font-medium cursor-pointer"
        >
          <span>{cat.name}</span>
          {cat.hasArrow && <FaChevronRight className="text-xs" />}
        </div>
      ))}
    </div>
  );
};

