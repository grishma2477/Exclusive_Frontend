import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import * as userService from "../services/UserService.js";

export const MyAccount = () => {
  const [error, setError] = useState(null);

  // submission + spinner state
  const [isSubmitting, setIsSubmitting] = useState(false); // disables button immediately
  const [showSpinner, setShowSpinner] = useState(false); // appears after 1s delay

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    email: "",
    phoneNumber: "",
    profilePicUrl: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    // e.preventDefault(); // avoid page refreshing when clicked on save button.
    console.log(formData);

    if (isSubmitting) return;

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.address ||
      !formData.email
    ) {
      setError("All fields are required.");
    }

    setError(null);
    setIsSubmitting(true);
    setShowSpinner(true);

    try {
      const res = await userService.updateProfile(
        formData.firstName,
        formData.lastName,
        formData.address
      );
      await new Promise((r) => setTimeout(r, 1500)); // delay for 1.5 sec
      if (!res.success) {
        setError(res.message);
        toast.error(res.message);
      }
      toast.success(res.message);
    } catch (error) {
      setError(error.response.data.message);
    } finally {
      setShowSpinner(false);
      setIsSubmitting(false);
    }
  };
  useEffect(() => {
    getMyProfile();
  }, []);

  const getMyProfile = async () => {
    const res = await userService.getMyProfile();
    if (!res.success) {
    }
    const userData = res.data;
    setFormData({
      firstName: userData.firstName || "",
      lastName: userData.lastName || "",
      address: userData.address || "",
      email: userData.email || "",
      phoneNumber: userData.phoneNumber || "",
      profilePicUrl: userData.profilePicUrl || "",
    });
  };
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-gray-800">
      {/* Centered spinner overlay (appears after 1s) */}
      {showSpinner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="w-14 h-14 rounded-full border-4 border-gray-200 border-t-red-500 animate-spin" />
        </div>
      )}
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-6">
        Home / <span className="text-black font-medium">My Account</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Sidebar */}
        <div>
          <h3 className="font-semibold text-sm mb-2">Manage My Account</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li className="text-red-500 font-medium">My Profile</li>
            <li className="hover:text-red-500 cursor-pointer">Address Book</li>
            <li className="hover:text-red-500 cursor-pointer">
              My Payment Options
            </li>
          </ul>
          <Link to="/my-orders">
            <h3 className="font-semibold text-sm mt-6 mb-2">My Orders</h3>
          </Link>
          <ul className="space-y-1 text-sm text-gray-700">
            <li className="hover:text-red-500 cursor-pointer">My Returns</li>
            <li className="hover:text-red-500 cursor-pointer">
              My Cancellations
            </li>
          </ul>

          <h3 className="font-semibold text-sm mt-6 mb-2">My Wishlist</h3>
        </div>

        {/* Form Section */}
        <div className="md:col-span-3 bg-white shadow rounded-lg p-8">
          <p className="text-right text-sm mb-4">
            Welcome!{" "}
            <span className="text-red-500 font-medium">{`${formData.firstName} ${formData.lastName}`}</span>
          </p>

          {/* Profile Picture */}
          <div className="flex justify-center mb-6">
            <img
              src={formData.profilePicUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-gray-300"
            />
          </div>

          <h2 className="text-xl font-semibold text-red-500 mb-6 text-center">
            Edit Your Profile
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className="border p-2 rounded w-full"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="border p-2 rounded w-full"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                disabled={true}
                className="border p-2 rounded w-full"
              />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                className="border p-2 rounded w-full"
              />
              {/* Error Message */}
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>

            {/* Password Section */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Password Changes</h3>
              <input
                type="password"
                placeholder="Current Password"
                className="border p-2 rounded w-full mb-3"
              />
              <input
                type="password"
                placeholder="New Password"
                className="border p-2 rounded w-full mb-3"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="border p-2 rounded w-full"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                className="text-gray-700 border px-6 py-2 rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};
