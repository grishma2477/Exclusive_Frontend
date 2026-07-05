import React from "react";
import cartImage from "../assets/images/cart-phone.png"; // update path if needed
import { Link, useNavigate, } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import * as authService from "../services/AuthService.js";
import { toast, ToastContainer } from "react-toastify";
import { Constant } from "../utils/Constant.js";

export const Login = () => {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // submission + spinner state
  const [isSubmitting, setIsSubmitting] = useState(false); // disables button immediately
  const [showSpinner, setShowSpinner] = useState(false); // appears after 1s delay

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!formData.email || !formData.password) {
      setError("All fields are required.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    setShowSpinner(true);

    try {
      const res = await authService.login(formData.email, formData.password);
      await new Promise((r) => setTimeout(r, 1500)); // delay for 1.5 sec
      if (!res.success) {
        setError(res.message);
        toast.error(res.message);
      }
      toast.success(res.message);
      localStorage.setItem(Constant.ROLE, res.data.role);
      localStorage.setItem(Constant.ACCESS_TOKEN, res.accessToken);
      localStorage.setItem(Constant.REFRESH_TOKEN, res.refreshToken);

      // perform navigation 
      navigate("/");

      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      setError(error.response.data.message);
    } finally {
      setShowSpinner(false);
      setIsSubmitting(false);
    }
  };
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Centered spinner overlay (appears after 1s) */}
      {showSpinner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="w-14 h-14 rounded-full border-4 border-gray-200 border-t-red-500 animate-spin" />
        </div>
      )}
      {/* Left image */}
      <div className="flex-1 bg-[#EAF1F8] flex items-center justify-center p-6">
        <img
          src={cartImage}
          alt="Shopping Visual"
          className="max-w-full h-auto"
        />
      </div>

      {/* Right form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-20 py-10">
        <h2 className="text-2xl font-semibold mb-2">Log in to Exclusive</h2>
        <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email or Phone Number"
            className="w-full border-b outline-none pb-2"
          />
          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border-b outline-none pb-2 pr-10"
              disabled={isSubmitting}
            />
            <span
              className="absolute right-2 top-2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword((p) => !p)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Error Message */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex justify-between items-center mt-2">
            <button
              type="submit"
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
            >
              Log In
            </button>

            <Link
              to="/forgot-password"
              className="text-sm text-blue-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};
