import React from "react";

import CTASection from "@/components/marketing/CTASection";
import HeroSection from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";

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
