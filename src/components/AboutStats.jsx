// src/components/about/AboutStats.jsx
import React from "react";
import { FaStore, FaDollarSign, FaShoppingBag, FaMoneyBillWave } from "react-icons/fa";

export const AboutStats = () => {
  const stats = [
    {
      id: 1,
      icon: <FaStore className="text-3xl text-white" />,
      number: "10.5k",
      label: "Sellers active our site",
      bg: "bg-white",
      iconBg: "bg-black",
      border: "border",
    },
    {
      id: 2,
      icon: <FaDollarSign className="text-3xl text-white" />,
      number: "33k",
      label: "Mopnthly Productuct Sale",
      bg: "bg-red-500",
      iconBg: "bg-black",
      border: "",
    },
    {
      id: 3,
      icon: <FaShoppingBag className="text-3xl text-white" />,
      number: "45.5k",
      label: "Customer active in our site",
      bg: "bg-white",
      iconBg: "bg-black",
      border: "border",
    },
    {
      id: 4,
      icon: <FaMoneyBillWave className="text-3xl text-white" />,
      number: "25k",
      label: "Anual gross sale in our site",
      bg: "bg-white",
      iconBg: "bg-black",
      border: "border",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className={`${stat.bg} ${stat.border} rounded-md text-center p-6 shadow-sm`}
        >
          <div className="flex items-center justify-center mb-4">
            <div className={`w-16 h-16 flex items-center justify-center rounded-full ${stat.iconBg}`}>
              {stat.icon}
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-1 text-white sm:text-black">{stat.number}</h3>
          <p className={`text-sm ${stat.bg === "bg-red-500" ? "text-white" : "text-gray-800"}`}>
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
};
