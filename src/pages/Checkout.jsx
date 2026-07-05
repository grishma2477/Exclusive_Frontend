import React, { useState } from "react";

export const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const cartItems = [
    { id: 1, name: "LCD Monitor", price: 650, image: "/images/monitor.jpg" },
    { id: 2, name: "H1 Gamepad", price: 1100, image: "/images/gamepad.jpg" },
  ];
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="p-6 md:p-12">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        Account / My Account / Product / View Cart / <span className="font-semibold text-black">CheckOut</span>
      </p>

      <h2 className="text-2xl font-bold mb-8">Billing Details</h2>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Billing Form */}
        <div className="flex-1 space-y-4">
          <input className="w-full border p-3 rounded" placeholder="First Name*" />
          <input className="w-full border p-3 rounded" placeholder="Company Name" />
          <input className="w-full border p-3 rounded" placeholder="Street Address*" />
          <input className="w-full border p-3 rounded" placeholder="Apartment, floor, etc. (optional)" />
          <input className="w-full border p-3 rounded" placeholder="Town/City*" />
          <input className="w-full border p-3 rounded" placeholder="Phone Number*" />
          <input className="w-full border p-3 rounded" placeholder="Email Address*" />

          <label className="flex items-center gap-2 mt-2 text-sm text-gray-600">
            <input type="checkbox" defaultChecked className="accent-red-500" />
            Save this information for faster check-out next time
          </label>
        </div>

        {/* Order Summary */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="space-y-3 border-b pb-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover" />
                  <span>{item.name}</span>
                </div>
                <span>${item.price}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between">
              <p>Subtotal:</p>
              <p>${subtotal}</p>
            </div>
            <div className="flex justify-between">
              <p>Shipping:</p>
              <p>Free</p>
            </div>
            <div className="flex justify-between font-semibold text-black">
              <p>Total:</p>
              <p>${subtotal}</p>
            </div>
          </div>

          {/* Payment Options */}
          <div className="space-y-2 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={() => setPaymentMethod("bank")}
              />
              Bank
              <img src="/images/payment.png" alt="cards" className="h-5 ml-3" />
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              Cash on delivery
            </label>
          </div>

          {/* Coupon and Button */}
          <div className="flex gap-2 mt-4">
            <input type="text" placeholder="Coupon Code" className="border px-4 py-2 rounded w-full" />
            <button className="bg-red-500 text-white px-4 py-2 rounded">Apply Coupon</button>
          </div>

          <button className="bg-red-500 text-white w-full py-3 rounded mt-4">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};
