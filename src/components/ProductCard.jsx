import React from "react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom"; // ✅ Import Link

export const ProductCard = ({ id, name, price, oldPrice, discount, rating, image }) => {
  return (
    <Link to={`/product/${id}`} className="block"> {/* ✅ Make the whole card clickable */}
      <div className="border rounded-lg p-4 relative bg-white shadow-sm hover:shadow-md transition">
        {/* Discount */}
        {discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{discount}%
          </div>
        )}

        {/* Wishlist Icon */}
        <div className="absolute top-2 right-2">
          <FaHeart className="text-gray-500" />
        </div>

        {/* Product Image */}
        <img src={image} alt={name} className="w-full h-32 object-contain mb-4" />

        {/* Product Info */}
        <h3 className="text-sm font-medium mb-1">{name}</h3>
        <div className="flex gap-2 text-sm mb-1">
          <span className="text-red-500 font-semibold">${price}</span>
          {oldPrice && (
            <span className="line-through text-gray-400">${oldPrice}</span>
          )}
        </div>
        <p className="text-yellow-500 text-sm">★ {rating}</p>
      </div>
    </Link>
  );
};


