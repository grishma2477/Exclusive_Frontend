import React from "react";
import { FaHeart, FaEye } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 3,
    reviews: 35,
    image: "/assets/images/dog-food.png",
  },
  {
    id: 2,
    name: "CANON EOS DSLR Camera",
    price: 360,
    rating: 4,
    reviews: 95,
    image: "/assets/images/canon-camera.png",
    button: true,
  },
  {
    id: 3,
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 5,
    reviews: 325,
    image: "/assets/images/asus-laptop.png",
  },
  {
    id: 4,
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    reviews: 145,
    image: "/assets/images/curology.png",
  },
  {
    id: 5,
    name: "Kids Electric Car",
    price: 960,
    rating: 5,
    reviews: 65,
    image: "/assets/images/kids-car.png",
    tag: "NEW",
    colors: ["#D42C2C", "#000000"],
  },
  {
    id: 6,
    name: "Jr. Zoom Soccer Cleats",
    price: 1160,
    rating: 5,
    reviews: 35,
    image: "/assets/images/cleats.png",
    tag: "NEW",
    colors: ["#E0EF00", "#000000"],
  },
  {
    id: 7,
    name: "GP11 Shooter USB Gamepad",
    price: 660,
    rating: 4,
    reviews: 55,
    image: "/assets/images/usb-gamepad.png",
    tag: "NEW",
    colors: ["#000000", "#FF0000"],
  },
  {
    id: 8,
    name: "Quilted Satin Jacket",
    price: 660,
    rating: 4,
    reviews: 55,
    image: "/assets/images/jacket.png",
    colors: ["#0E2E2E", "#FF0000"],
  },
];

export const ExploreProduct = () => {
  return (
    <section className="py-10">
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-red-500 font-semibold text-sm">Our Products</p>
          <h2 className="text-2xl font-bold">Explore Our Products</h2>
        </div>

        {/* Arrows (static for now) */}
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300">
            ←
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300">
            →
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-100 p-4 rounded-lg relative group"
          >
            {/* New Badge */}
            {product.tag && (
              <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded font-semibold">
                {product.tag}
              </span>
            )}

            {/* Action Icons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="bg-white p-2 rounded-full shadow hover:bg-gray-200">
                <FaHeart className="text-gray-600 text-sm" />
              </button>
              <button className="bg-white p-2 rounded-full shadow hover:bg-gray-200">
                <FaEye className="text-gray-600 text-sm" />
              </button>
            </div>

            {/* Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-contain mb-4"
            />

            {/* Add to cart button */}
            {product.button && (
              <button className="w-full bg-black text-white py-2 mb-2">
                Add To Cart
              </button>
            )}

            {/* Info */}
            <h3 className="text-sm font-semibold text-gray-800 mb-1">
              {product.name}
            </h3>
            <p className="text-red-500 font-bold text-sm mb-1">
              ${product.price}
            </p>

            {/* Rating */}
            <div className="flex items-center text-yellow-500 text-sm mb-1">
              {"★".repeat(product.rating)}
              {"☆".repeat(5 - product.rating)}
              <span className="text-gray-600 ml-2">({product.reviews})</span>
            </div>

            {/* Color options */}
            {product.colors && (
              <div className="flex gap-2 mt-1">
                {product.colors.map((color, idx) => (
                  <div
                    key={idx}
                    className="w-4 h-4 rounded-full border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-8">
        <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
          View All Products
        </button>
      </div>
    </section>
  );
};
