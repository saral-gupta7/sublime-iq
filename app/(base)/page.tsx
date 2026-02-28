import React from "react";

import CTASection from "@/components/CTASection";
import HeroSection from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";

const Home = async () => {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <WhyChooseUs />
      <CTASection />
    </div>
  );
};

export default Home;
