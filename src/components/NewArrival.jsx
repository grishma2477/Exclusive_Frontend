import React from "react";
import ps5 from "../assets/images/ps5.png";
import women from "../assets/images/women.png";
import perfume from "../assets/images/perfume.png";
import speakers from "../assets/images/speakers.png";

export const NewArrival = () => {
  return (
    <section className="py-10">
      {/* Header */}
      <div className="mb-6">
        <p className="text-red-500 font-semibold text-sm">Featured</p>
        <h2 className="text-2xl font-bold">New Arrival</h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column: PlayStation */}
        <div className="relative aspect-[2/2] bg-black rounded-lg overflow-hidden">
          <img
            src={ps5}
            alt="PlayStation 5"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-lg font-semibold">PlayStation 5</h3>
            <p className="text-sm mb-2">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="underline font-medium">Shop Now</button>
          </div>
        </div>

        {/* Right Column: Nested Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          {/* Top Full Width: Women's Collection */}
          <div className="col-span-2 relative aspect-[2/1] bg-black rounded-lg overflow-hidden">
            <img
              src={women}
              alt="Women's Collections"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1/2 left-6 transform -translate-y-1/2 text-white">
              <h3 className="text-lg font-semibold">Women’s Collections</h3>
              <p className="text-sm mb-2">
                Featured woman collections that give you another vibe.
              </p>
              <button className="underline font-medium">Shop Now</button>
            </div>
          </div>

          {/* Bottom Left: Speakers */}
          <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
            <img
              src={speakers}
              alt="Speakers"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-lg font-semibold">Speakers</h3>
              <p className="text-sm mb-1">Amazon wireless speakers</p>
              <button className="underline font-medium">Shop Now</button>
            </div>
          </div>

          {/* Bottom Right: Perfume */}
          <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
            <img
              src={perfume}
              alt="Perfume"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-lg font-semibold">Perfume</h3>
              <p className="text-sm mb-1">GUCCI INTENSE OUD EDP</p>
              <button className="underline font-medium">Shop Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
