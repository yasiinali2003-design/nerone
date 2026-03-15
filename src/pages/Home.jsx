import React from "react";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import HighlightsSection from "@/components/home/HighlightsSection";
import AwardsSection from "@/components/home/AwardsSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div>
      <div style={{ scrollSnapAlign: 'start' }}>
        <HeroSection />
      </div>
      <div style={{ scrollSnapAlign: 'start' }}>
        <AboutSection />
      </div>
      <div style={{ scrollSnapAlign: 'start' }}>
        <HighlightsSection />
      </div>
      <div style={{ scrollSnapAlign: 'start' }}>
        <AwardsSection />
      </div>
      <div style={{ scrollSnapAlign: 'start' }}>
        <CTASection />
      </div>
    </div>
  );
}