import React from "react";
import { FaShippingFast, FaHeadphonesAlt, FaShieldAlt } from "react-icons/fa";

export const ServiceHighlights = () => {
  const features = [
    {
      icon: <FaShippingFast className="text-xl" />,
      title: "FREE AND FAST DELIVERY",
      desc: "Free delivery for all orders over $140",
    },
    {
      icon: <FaHeadphonesAlt className="text-xl" />,
      title: "24/7 CUSTOMER SERVICE",
      desc: "Friendly 24/7 customer support",
    },
    {
      icon: <FaShieldAlt className="text-xl" />,
      title: "MONEY BACK GUARANTEE",
      desc: "We return money within 30 days",
    },
  ];

  return (
    <section className="py-12">
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 text-center">
        {features.map((f, i) => (
          <div key={i}>
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4 mx-auto">
              {f.icon}
            </div>
            <h3 className="font-bold text-lg mb-1">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
