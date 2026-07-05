import React from "react";
import {ProductCard} from "./ProductCard";
import gamepad from "../assets/images/gamepad.png"
import keyboard from "../assets/images/keyboard.png"
import monitor from "../assets/images/monitor.png"

const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    discount: 40,
    rating: 88,
    image: gamepad,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 75,
    image: keyboard,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: 30,
    rating: 99,
    image: monitor,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    discount: 25,
    rating: 99,
    image: "/assets/images/chair.png",
  },
];

export const FlashSales = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-red-500 text-sm font-semibold">Today’s</p>
          <h2 className="text-2xl font-bold">Flash Sales</h2>
        </div>
        <div className="flex space-x-4 text-center">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, idx) => (
            <div key={idx}>
              <p className="text-xl font-bold">03</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      <div className="text-center mt-6">
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
          View All Products
        </button>
      </div>
    </div>
  );
};

