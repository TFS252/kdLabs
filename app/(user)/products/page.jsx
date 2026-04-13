import React from "react";
import AboutHeroSection from "@/components/user/about/heroSection";
import FilterSection from "@/components/user/about/filterSection";
import ProductCardsSection from "@/components/user/about/productSection";
import FeatureHighlights from "@/components/user/about/FeatureHighlights";

const page = () => {
  return (
    <div className="">
      <AboutHeroSection />
      <FilterSection />
      <ProductCardsSection />
      <FeatureHighlights />
    </div>
  );
};

export default page;
