import React from "react";

import HeroSection from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";

const Home = async () => {
  return (
    <div>
      <HeroSection />
      <HowItWorks />
      <WhyChooseUs />
    </div>
  );
};

export default Home;
