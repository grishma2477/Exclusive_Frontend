import React, { useState } from "react";
import cartImage from "../assets/images/cart-phone.png"; // update path as needed
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import * as authService from "../services/AuthService.js";

export const SignUp = () => {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.phoneNumber
    ) {
      setError("All fields are required.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password doesn't match.");
      return;
    }

    setError(null);
    setIsRegistering(true);
    setShowSpinner(true);
    //TODO- #1: Real API call here.

    try {
      const res = await authService.register(
        formData.name,
        formData.email,
        formData.password,
        formData.phoneNumber
      );
      console.log(res);
      await new Promise((r) => setTimeout(r, 1500)); // delay for 1.5 sec
      if (!res.success) {
        setError(res.message);
        toast.error(res.message);
      }

      // perform navigation
      navigate("/login");

      
    } catch (error) {
      setError(error.response.data.message);
    } finally {
      setShowSpinner(false);
      setIsRegistering(false);
    }


  };

  return (
    <div className="relative flex flex-col md:flex-row min-h-screen">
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
        <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
        <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            placeholder="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border-b outline-none pb-2"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border-b outline-none pb-2"
          />

          {/* Phone Number */}
          <input
            type="tel"
            placeholder="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full border-b outline-none pb-2"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border-b outline-none pb-2 pr-10"
            />
            <span
              className="absolute right-2 top-2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword((p) => !p)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border-b outline-none pb-2 pr-10"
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

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={isRegistering}
            className={`w-full text-white py-2 rounded mt-4 transition ${
              isRegistering
                ? "bg-red-400 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {isRegistering ? "Processing..." : "Create Account"}
          </button>

          {/* Google Signup */}
          <button
            type="button"
            className="w-full flex items-center justify-center border py-2 rounded gap-2 disabled:opacity-60"
            disabled={isRegistering}
          >
            <FaGoogle /> Sign up with Google
          </button>

          {/* Link to login */}
          <p className="text-sm text-center mt-6">
            Already have account?{" "}
            <Link to="/login" className="font-semibold underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};
