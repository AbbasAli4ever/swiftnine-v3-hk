import React from "react";
import { BackgroundSection } from "./sections/BackgroundSection";
import { ContentSection } from "./sections/ContentSection";
import { ExperienceWrapperSection } from "./sections/ExperienceWrapperSection";
import { FaqSection } from "./sections/FaqSection";
import { FeatureHighlightSection } from "./sections/FeatureHighlightSection";
import { FeatureWrapperSection } from "./sections/FeatureWrapperSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { LazyLoadingSection } from "./sections/LazyLoadingSection";
import { MainContentSection } from "./sections/MainContentSection";
import { MainSection } from "./sections/MainSection";
import { PricingPlansSection } from "./sections/PricingPlansSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { UserExperienceSection } from "./sections/UserExperienceSection";
import Image from "next/image"; 
export const Desktop = (): JSX.Element => {
  return (
    <div className="bg-black overflow-hidden w-full relative">
      {/* Navigation */}
      <nav className="flex w-full items-center justify-between px-6 sm:px-8 md:px-12 lg:px-[100px] py-3 fixed top-0 left-0 z-50 bg-[#ffffff0d] backdrop-blur-md backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12px)_brightness(100%)]">
        {/* Logo */}
        <div className="flex items-center sm:gap-10 md:gap-14 relative w-[140px] sm:w-[160px] md:w-[180px]">
          <div className="relative w-[140px] sm:w-[160px] md:w-[182px] h-[32px] sm:h-[36px] md:h-[42px] bg-center bg-cover"/>
          <img
              className=""
              alt="Frame"
              src="/frame-427322003.png"
            />
        </div>

        {/* Button */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center justify-center gap-2.5 px-4 sm:px-6 py-2 relative bg-[#6c04fd] rounded-lg overflow-hidden">
            <img
              className="w-5 sm:w-6 h-[18px] sm:h-[20.02px]"
              alt="Frame"
              src="/frame-12.svg"
            />
            <div className="cursor-pointer font-bold text-[#eeeeee] text-sm sm:text-base leading-tight whitespace-nowrap" onClick={() => window.open("https://wa.me/447848102776", "_blank")}>
              Let Chat
            </div>

            {/* Background Blur Circle */}
            <div className="absolute top-2 left-[-3.5rem] w-[80px] h-[60px] sm:w-[98px] sm:h-[70px] rounded-[49px/35px] bg-[#d9d9d9] blur-[24px] sm:blur-[27px]" />
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-[1440px] mx-auto pt-[80px] px-4 sm:px-6 md:px-10 lg:px-0">
        <HeroSection />
        <TestimonialsSection />
        <UserExperienceSection />
        <FeatureHighlightSection />
        <FeatureWrapperSection />
        <ExperienceWrapperSection />
        <MainContentSection />
        <PricingPlansSection />
        <MainSection />
        <FaqSection />
        <BackgroundSection />
        <ContentSection />
        <LazyLoadingSection />
      </div>

      <FooterSection />
    </div>
  );
};
