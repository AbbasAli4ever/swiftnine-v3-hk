"use client";

import React, { useState, lazy, Suspense, useEffect } from "react";
const TestimonialsSection = lazy(
  () => import("./sections/TestimonialsSection")
);
import gsap from "gsap";
const UserExperienceSection = lazy(
  () => import("./sections/UserExperienceSection")
);
const FeatureHighlightSection = lazy(
  () => import("./sections/FeatureHighlightSection")
);
const FeatureWrapperSection = lazy(
  () => import("./sections/FeatureWrapperSection")
);
const ExperienceWrapperSection = lazy(
  () => import("./sections/ExperienceWrapperSection")
);
const MainContentSection = lazy(() => import("./sections/MainContentSection"));
const PricingPlansSection = lazy(
  () => import("./sections/PricingPlansSection")
);
const MainSection = lazy(() => import("./sections/MainSection"));
const FaqSection = lazy(() => import("./sections/FaqSection"));
const BackgroundSection = lazy(() => import("./sections/BackgroundSection"));
const ContentSection = lazy(() => import("./sections/ContentSection"));
const LazyLoadingSection = lazy(() => import("./sections/LazyLoadingSection"));

import { Modal } from "../../components/ui/Modal";
import HeroSection from "./sections/HeroSection";
import FooterSection from "./sections/FooterSection";
import PartnerSlider from "./sections/PartnerSlider/PartnerSlider";

export const Desktop = (): JSX.Element => {
  const [showCalendly, setShowCalendly] = useState(false);
  useEffect(() => {
    const bounce = () => {
      gsap.fromTo(
        ".whatsapp-float",
        { y: 0 },
        {
          y: -60,
          duration: 0.1,
          ease: "power1.out",
          yoyo: true,
          repeat: 3,
        }
      );
    };

    const timeout = setTimeout(bounce, 3000);
    const interval = setInterval(bounce, 8000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-black overflow-hidden w-full relative">
      {/* Navbar */}
      <nav
        className="flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-[100px] py-3
                   fixed top-0 left-0 w-full z-50 bg-[#ffffff0d] backdrop-blur-md "
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/frame-427322003.webp"
            alt="Frame"
            className="w-[120px] sm:w-[160px] md:w-[180px] h-auto object-contain"
            width={180}
            height={50}
          />
        </div>

        {/* Buttons - horizontal on all screens */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* WhatsApp Button */}
          <button
            onClick={() =>
              window.open(
                "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
                "_blank"
              )
            }
            className="flex items-center justify-center gap-2 px-3 sm:px-6 py-2
                       bg-[#6c04fd] rounded-lg overflow-hidden cursor-pointer
                       transition hover:opacity-90 relative text-xs sm:text-sm md:text-base"
          >
            <img
              className="w-4 sm:w-6 h-[17px] sm:h-[20px]"
              alt="Chat Icon"
              src="/frame-12.svg"
            />
            <span className="font-bold text-[9px] sm:text-sm md:text-base  transition text-[#eeeeee] whitespace-nowrap">
              Let’s Chat
            </span>

            {/* Glow effect */}
            <div
              className="absolute top-2 left-[-3.5rem] w-[80px] h-[60px] sm:w-[98px] sm:h-[70px]
                            rounded-[49px/35px] bg-[#d9d9d9] blur-[24px] sm:blur-[27px]"
            />
          </button>

          {/* Schedule Meeting Button */}
          <button
            onClick={() => setShowCalendly(true)}
            className="flex items-center justify-center px-3 sm:px-6 py-2
                       border border-white/20 hover:bg-white/10 rounded-lg
                       text-white font-bold text-[9px] sm:text-sm md:text-base whitespace-nowrap transition"
          >
            Schedule a Meeting!
          </button>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="max-w-[1440px] mx-auto pt-[90px] px-4 sm:px-6 md:px-10 lg:px-0">
        <HeroSection />
        <Suspense
          fallback={
            <div className="text-white text-center py-10">Loading...</div>
          }
        >
          <PartnerSlider />
          <TestimonialsSection />

          <UserExperienceSection />
          {/* <FeatureHighlightSection /> */}
          {/* <FeatureWrapperSection /> */}
          <ExperienceWrapperSection />
          <MainContentSection />
          <PricingPlansSection />
          <MainSection />
          <FaqSection />
          <BackgroundSection />
          <ContentSection />
          <LazyLoadingSection />
        </Suspense>
      </div>

      <FooterSection />

      <Suspense fallback={null}>
        {showCalendly && (
          <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
            <iframe
              src="https://calendly.com/numair-swiftnine/30min"
              width="100%"
              height="850"
              frameBorder="0"
              allowFullScreen
              className="rounded-b-xl"
            ></iframe>
          </Modal>
        )}
      </Suspense>
      {/* Floating WhatsApp Button */}
      <a
        href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          window.open(
            "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
            "_blank"
          )
        }
        className="whatsapp-float fixed bottom-5 right-5 sm:bottom-8 sm:right-8 text-white rounded-full shadow-lg transition-all duration-300 z-[1000] flex items-center justify-center"
      >
        <img
          src="/icons/whatsapp.png"
          alt="WhatsApp"
          className="w-12 h-12 sm:w-20 sm:h-20"
        />
      </a>
    </div>
  );
};
