import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-4 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-700 pb-8">
        {/* Exclusive */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Exclusive</h2>
          <p className="mb-2">Subscribe</p>
          <p className="text-sm mb-4">Get 10% off your first order</p>
          <div className="flex items-center border border-white rounded px-2 py-1">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-black outline-none text-white text-sm flex-1 px-2"
            />
            <FaPaperPlane className="text-white" />
          </div>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Support</h2>
          <p className="text-sm mb-2">111 Bijoy sarani, Dhaka,</p>
          <p className="text-sm mb-2">DH 1515, Bangladesh.</p>
          <p className="text-sm mb-2">exclusive@gmail.com</p>
          <p className="text-sm">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Account</h2>
          <ul className="text-sm space-y-2">
            <li>
              <Link to="/account" className="hover:underline">My Account</Link>
            </li>
            <li>
              <Link to="/login" className="hover:underline">Login / Register</Link>
            </li>
            <li>
              <Link to="/cart" className="hover:underline">Cart</Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:underline">Wishlist</Link>
            </li>
            <li>
              <Link to="/shop" className="hover:underline">Shop</Link>
            </li>
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Quick Link</h2>
          <ul className="text-sm space-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms" className="hover:underline">Terms Of Use</Link>
            </li>
            <li>
              <Link to="/faq" className="hover:underline">FAQ</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Download App</h2>
          <p className="text-sm mb-2">Save $3 with App New User Only</p>
          <div className="flex gap-2 mb-4">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=https://example.com"
              alt="QR Code"
              className="w-16 h-16"
            />
            <div className="flex flex-col gap-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="w-28"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="w-28"
              />
            </div>
          </div>
          <div className="flex gap-4 text-xl">
            <FaFacebookF className="cursor-pointer" />
            <FaTwitter className="cursor-pointer" />
            <FaInstagram className="cursor-pointer" />
            <FaLinkedinIn className="cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-6">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
};
