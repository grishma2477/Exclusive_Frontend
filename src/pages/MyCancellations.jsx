// src/pages/MyCancellations.jsx
import React from "react";

export const MyCancellations = () => {
  const cancellations = [
    { id: 3, item: "Gaming Chair", date: "2025-07-15", reason: "Changed Mind" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-6">My Cancellations</h2>
      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Order ID</th>
            <th className="p-3">Item</th>
            <th className="p-3">Date</th>
            <th className="p-3">Reason</th>
          </tr>
        </thead>
        <tbody>
          {cancellations.map((cancel) => (
            <tr key={cancel.id} className="border-t">
              <td className="p-3">#{cancel.id}</td>
              <td className="p-3">{cancel.item}</td>
              <td className="p-3">{cancel.date}</td>
              <td className="p-3">{cancel.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};