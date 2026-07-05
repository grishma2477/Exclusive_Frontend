// src/components/about/OurStory.jsx
import React from "react";
import aboutImg from "../assets/images/jbl.png"; // replace with actual image path

export const OurStory = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Text Content */}
        <div>
          <h2 className="text-5xl font-semibold mb-6">Our Story</h2>
          <p className="text-gray-700 mb-5 leading-relaxed">
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a wide
            range of tailored marketing, data and service solutions, Exclusive has
            10,500 sellers and 300 brands and serves 3 million customers across the
            region.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Exclusive has more than 1 Million products to offer, growing at a very
            fast pace. Exclusive offers a diverse assortment in categories ranging
            from consumer.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full">
          <img src={aboutImg} alt="Our Story" className="rounded-lg w-full object-cover" />
        </div>
      </div>
    </section>
  );
};
