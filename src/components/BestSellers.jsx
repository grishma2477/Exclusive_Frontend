import React from "react";
import { FaHeart, FaEye } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "The north coat",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
    image: "/assets/images/north-coat.png",
  },
  {
    id: 2,
    name: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
    image: "/assets/images/gucci-bag.png",
  },
  {
    id: 3,
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
    image: "/assets/images/cpu-cooler.png",
  },
  {
    id: 4,
    name: "Small BookSelf",
    price: 360,
    oldPrice: null,
    rating: 5,
    reviews: 65,
    image: "/assets/images/bookshelf.png",
  },
];

export const BestSellers = () => {
  return (
    <section className="py-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-red-500 font-semibold text-sm">This Month</p>
          <h2 className="text-2xl font-bold">Best Selling Products</h2>
        </div>
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
          View All
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="relative bg-gray-100 p-4 rounded-lg group hover:shadow-md transition-all"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-contain"
            />

            {/* Action Icons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-200">
                <FaHeart className="text-gray-600 text-sm" />
              </button>
              <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-200">
                <FaEye className="text-gray-600 text-sm" />
              </button>
            </div>

            {/* Product Info */}
            <h3 className="mt-4 text-sm font-semibold text-gray-800">
              {item.name}
            </h3>
            <div className="flex gap-2 text-sm mt-1">
              <span className="text-red-500 font-semibold">${item.price}</span>
              {item.oldPrice && (
                <span className="line-through text-gray-400">
                  ${item.oldPrice}
                </span>
              )}
            </div>
            <div className="text-yellow-500 text-sm mt-1">
              {"★".repeat(Math.floor(item.rating))}
              {item.rating < 5 && "½"} <span className="text-gray-600">({item.reviews})</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
