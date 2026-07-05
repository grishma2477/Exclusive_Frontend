import React from "react";
import { OurStory } from "../components/OurStory";
import { AboutStats } from "../components/AboutStats";
import { TeamSection } from "../components/TeamSection";
import { TrustHighlights } from "../components/TrustHighlights";

export const About = () => {
  return (
    <main className="bg-white text-gray-800">
      <OurStory />
      <AboutStats />
      <TeamSection />
      <TrustHighlights />
    </main>
  );
};
