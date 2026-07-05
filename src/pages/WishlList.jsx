import React from "react";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { JustForYou } from "../components/JustForYou";
import { useCart } from "../context/CartContext";

const wishlistItems = [
  {
    id: 1,
    name: "Gucci duffle bag",
    price: 960,
    originalPrice: 1160,
    image: "/images/bag.png",
    discount: "-35%",
  },
  {
    id: 2,
    name: "RGB liquid CPU Cooler",
    price: 1960,
    image: "/images/cooler.png",
  },
  {
    id: 3,
    name: "GP11 Shooter USB Gamepad",
    price: 550,
    image: "/images/gamepad.png",
  },
  {
    id: 4,
    name: "Quilted Satin Jacket",
    price: 750,
    image: "/images/jacket.png",
  },
];

export const Wishlist = () => {
  const { addToCart } = useCart(); // ✅ Access addToCart from context

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-gray-800">
      <h2 className="text-xl font-semibold mb-4">Wishlist ({wishlistItems.length})</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map((item) => (
          <div key={item.id} className="border shadow-sm p-4 relative">
            {item.discount && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                {item.discount}
              </span>
            )}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-contain mb-4"
            />
            <button className="absolute top-2 right-2">
              <FaTrash className="text-gray-500 hover:text-red-600" />
            </button>

            {/* ✅ Updated Add To Cart Button */}
            <button
              onClick={() => addToCart(item)}
              className="bg-black text-white py-2 w-full flex items-center justify-center gap-2 mb-2 hover:bg-gray-800"
            >
              <FaShoppingCart /> Add To Cart
            </button>

            <p className="text-sm">{item.name}</p>
            <div className="text-red-600 font-semibold">${item.price}</div>
            {item.originalPrice && (
              <div className="text-sm text-gray-500 line-through">
                ${item.originalPrice}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Move All To Cart Button */}
      <div className="text-right mt-6">
        <button
          onClick={() => wishlistItems.forEach((item) => addToCart(item))}
          className="px-6 py-2 border rounded hover:bg-gray-100"
        >
          Move All To Bag
        </button>
      </div>

      {/* Just For You Section */}
      <JustForYou />
    </div>
  );
};
