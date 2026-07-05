import React from "react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-center justify-center px-4">
      {/* Breadcrumb */}
      <div className="text-gray-500 text-sm mb-4 text-left max-w-4xl mx-auto">
        <span className="text-gray-400">Home</span> / <span>404 Error</span>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto">
        <h1 className="text-6xl font-bold mb-4">404 Not Found</h1>
        <p className="text-gray-600 mb-8">
          Your visited page not found. You may go home page.
        </p>
        <Link
          to="/"
          className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-md transition"
        >
          Back to home page
        </Link>
      </div>
    </div>
  );
};
