// src/components/about/TeamSection.jsx
import React from "react";
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const teamMembers = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/images/team/tom-cruise.png",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image: "/images/team/emma-watson.png",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image: "/images/team/will-smith.png",
  },
];

export const TeamSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-[320px] object-contain mb-6 rounded-lg"
            />
            <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{member.role}</p>
            <div className="flex gap-4 text-xl text-gray-700">
              <FaTwitter className="hover:text-black cursor-pointer" />
              <FaInstagram className="hover:text-black cursor-pointer" />
              <FaLinkedin className="hover:text-black cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
