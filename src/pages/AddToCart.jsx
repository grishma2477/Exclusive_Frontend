import React from "react";
import { FaTrash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const AddToCart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity } = useCart(); // ✅ use cart from context

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6 md:p-12">
      <h2 className="text-2xl font-bold mb-8">Your Shopping Cart</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border rounded-md shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Quantity</th>
              <th className="p-4">Subtotal</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="flex items-center gap-4 p-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  {item.name}
                </td>
                <td className="p-4">${item.price}</td>
                <td className="p-4">
                  <select
                    className="border p-2 rounded"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map((qty) => (
                      <option key={qty} value={qty}>
                        {qty}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-4">${item.price * item.quantity}</td>
                <td
                  className="p-4 text-red-500 cursor-pointer"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FaTrash />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row justify-between mt-6 gap-4">
        <Link
          to="/"
          className="border border-gray-400 text-gray-700 px-6 py-2 rounded hover:bg-gray-100 text-sm"
        >
          Return To Shop
        </Link>
        <button className="border border-gray-400 text-gray-700 px-6 py-2 rounded hover:bg-gray-100 text-sm">
          Update Cart
        </button>
      </div>

      {/* Coupon & Total Section */}
      <div className="flex flex-col md:flex-row justify-between mt-12 gap-6">
        {/* Coupon */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Coupon Code"
            className="border px-4 py-2 rounded w-64"
          />
          <button className="bg-red-500 text-white px-6 py-2 rounded">Apply Coupon</button>
        </div>

        {/* Cart Total */}
        <div className="border border-gray-400 rounded p-6 w-full md:w-1/3">
          <h3 className="text-lg font-bold mb-4">Cart Total</h3>
          <div className="flex justify-between mb-2">
            <p>Subtotal:</p>
            <p>${subtotal}</p>
          </div>
          <div className="flex justify-between mb-2">
            <p>Shipping:</p>
            <p>Free</p>
          </div>
          <div className="flex justify-between font-semibold text-lg mb-4">
            <p>Total:</p>
            <p>${subtotal}</p>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
};
