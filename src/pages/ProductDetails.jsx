import React, { useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from '../context/CartContext';
import { useNavigate, useParams } from "react-router-dom";
import gamepad from "../assets/images/gamepad.png"
import keyboard from "../assets/images/keyboard.png"
import monitor from "../assets/images/monitor.png"

export const ProductDetails = () => {
    const {id} = useParams();
  const [quantity, setQuantity] = useState(2);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "HAVIT HV-G92 Gamepad",
      price: 120,
      oldPrice: 160,
      discount: 40,
      rating: 88,
      image: gamepad,
      colors: ["#000", "#d10000"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: true,
    },
    {
      id: 2,
      name: "AK-900 Wired Keyboard",
      price: 960,
      oldPrice: 1160,
      discount: 35,
      rating: 75,
      image: keyboard,
      colors: ["#000", "#d10000"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: true,
    },
    {
      id: 3,
      name: "IPS LCD Gaming Monitor",
      price: 370,
      oldPrice: 400,
      discount: 30,
      rating: 99,
      image: monitor,
      colors: ["#000", "#d10000"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: true,
    },
    {
      id: 4,
      name: "S-Series Comfort Chair",
      price: 375,
      oldPrice: 400,
      discount: 25,
      rating: 99,
      image: "/assets/images/chair.png",
      colors: ["#000", "#d10000"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: true,
    },
  ];

  const product = products.filter((item)=>item.id==id)[0]
  console.log(product);
  

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    navigate("/addToCart");
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Section */}
        <div>
          {/* Main Product Image */}
          <img src={product.image} alt={product.name} className="w-full h-96 object-contain border" />
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[1, 2, 3, 4].map((_, i) => (
              <img key={i} src={product.image} alt="" className="h-20 object-contain border p-2" />
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
          <div className="flex items-center gap-2 text-yellow-500 text-sm mb-1">
            {"★★★★★"} <span className="text-gray-500">(150 Reviews)</span>
          </div>
          <p className="text-lg font-bold mb-1">${product.price.toFixed(2)}</p>
          <p className="text-green-500 mb-4">{product.stock ? "In Stock" : "Out of Stock"}</p>

          <p className="text-sm text-gray-700 mb-4">{product.description}</p>

          {/* Colors */}
          <div className="mb-4">
            <p className="font-semibold mb-1">Colours:</p>
            <div className="flex gap-3">
              {product.colors.map((color, i) => (
                <span
                  key={i}
                  className="w-6 h-6 rounded-full border cursor-pointer"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-4">
            <p className="font-semibold mb-1">Size:</p>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className="px-2 py-1 border border-gray-300 text-sm hover:bg-gray-100"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-2 border">
              -
            </button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} className="px-2 border">
              +
            </button>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 flex items-center gap-2"
            >
              <FaShoppingCart /> Buy Now
            </button>
            <button className="border px-4 py-2 rounded hover:bg-gray-100">
              <FaHeart className="text-gray-600" />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="mt-8 space-y-4 text-sm border-t pt-4">
            <div>
              <strong>Free Delivery</strong>
              <p>Enter your postal code for Delivery Availability</p>
            </div>
            <div>
              <strong>Return Delivery</strong>
              <p>Free 30 Days Delivery Returns. Details</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items (Mockup) */}
      <div className="mt-16">
        <h3 className="text-lg font-semibold mb-4">Related Items</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border p-4 text-center">
              <img src={product.image} alt="Related" className="h-24 mx-auto mb-2 object-contain" />
              <p className="text-sm">{product.name}</p>
              <p className="text-red-500 font-semibold">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
