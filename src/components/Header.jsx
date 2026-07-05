import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaBoxOpen,
  FaTimesCircle,
  FaStar,
  FaSignOutAlt,
} from "react-icons/fa";

export const Header = () => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Top Bar */}
      <div className="bg-black text-white text-sm flex justify-between px-6 py-2">
        <p>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <span className="font-semibold underline cursor-pointer">ShopNow</span>
        </p>
        <p>English ▼</p>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-black">
          Exclusive
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <Link to="/" className="hover:border-b-2 border-black">Home</Link>
          <Link to="/contact" className="hover:border-b-2 border-black">Contact</Link>
          <Link to="/about" className="hover:border-b-2 border-black">About</Link>
          <Link to="/signup" className="hover:border-b-2 border-black">Sign Up</Link>
        </nav>

        {/* Search and Icons */}
        <div className="flex items-center space-x-4 relative">
          {/* Search */}
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="pl-4 pr-10 py-2 border rounded-md text-sm bg-gray-100"
            />
            <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          </div>

          {/* Wishlist */}
          <Link to="/wishlist" className="relative">
            <FaHeart className="text-xl cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
              4
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-xl cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
              2
            </span>
          </Link>

          {/* User Dropdown */}
          <div className="relative">
            <div
              onClick={() => setDropdownOpen(!isDropdownOpen)}
              className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center cursor-pointer text-white"
            >
              <FaUser />
            </div>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded shadow-lg z-50 py-2 text-sm text-gray-700">
                <Link to="/my-account" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                  <FaUser /> Manage My Account
                </Link>
                <Link to="/my-orders" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                  <FaBoxOpen /> My Order
                </Link>
                <Link to="/my-cancellations" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                  <FaTimesCircle /> My Cancellations
                </Link>
                <Link to="/my-reviews" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                  <FaStar /> My Reviews
                </Link>
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
                  onClick={() => {
                    // handle logout here
                    setDropdownOpen(false);
                  }}
                >
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

