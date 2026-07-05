import React from "react";
import { FaShippingFast, FaHeadset, FaShieldAlt } from "react-icons/fa";

const services = [
  {
    icon: <FaShippingFast className="text-white text-2xl" />,
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
  },
  {
    icon: <FaHeadset className="text-white text-2xl" />,
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
  },
  {
    icon: <FaShieldAlt className="text-white text-2xl" />,
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
  },
];

export const TrustHighlights = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center ring-8 ring-gray-300 mb-4">
              {service.icon}
            </div>
            <h3 className="text-lg font-semibold mb-1">{service.title}</h3>
            <p className="text-sm text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
