// src/pages/MyReviews.jsx
import React from "react";
import { FaStar } from "react-icons/fa";

export const MyReviews = () => {
  const reviews = [
    {
      id: 1,
      product: "HAVIT HV-G92 Gamepad",
      rating: 5,
      comment: "Excellent product! Smooth controls and durable build.",
    },
    {
      id: 2,
      product: "ASUS Laptop",
      rating: 4,
      comment: "Great performance, but battery life could be better.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-6">My Reviews</h2>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border p-4 rounded shadow-sm">
            <h3 className="font-semibold text-lg mb-1">{review.product}</h3>
            <div className="text-yellow-500 mb-2">
              {Array(review.rating).fill(<FaStar />)}
            </div>
            <p className="text-sm text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


