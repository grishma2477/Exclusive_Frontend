// src/pages/MyOrders.jsx
import React from "react";

export const MyOrders = () => {
  const orders = [
    { id: 1, item: "ASUS Gaming Laptop", date: "2025-07-20", status: "Delivered" },
    { id: 2, item: "RGB Cooler", date: "2025-07-22", status: "Shipped" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-6">My Orders</h2>
      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Order ID</th>
            <th className="p-3">Item</th>
            <th className="p-3">Date</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t">
              <td className="p-3">#{order.id}</td>
              <td className="p-3">{order.item}</td>
              <td className="p-3">{order.date}</td>
              <td className="p-3">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};



