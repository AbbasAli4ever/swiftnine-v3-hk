import React from "react";
import { Button } from "../../components/ui/button";
import { useState, lazy, Suspense, useEffect } from "react";
import { ComponentNodeSection } from "./sections/ComponentNodeSection";
import { ContentFrameSection } from "./sections/ContentFrameSection";
import { FrameContainerSection } from "./sections/FrameContainerSection";
import { FrequentlyAskedQuestionsSection } from "./sections/FrequentlyAskedQuestionsSection";
import { GeneralSection } from "./sections/GeneralSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { LayoutWrapperSection } from "./sections/LayoutWrapperSection";
import { MainContentSection } from "./sections/MainContentSection";
import { PricingPlansSection } from "./sections/PricingPlansSection";
import { SiteFooterSection } from "./sections/SiteFooterSection";
import { SpecialistServicesSection } from "./sections/SpecialistServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { UserExperienceSection } from "./sections/UserExperienceSection";
import AlertBar from "../../components/AlertBar";
import { Modal } from "../../components/ui/Modal";
import { gsap } from "gsap";

// const timerSegments = [
//   { value: "04d", className: "w-[32.7px]" },
//   { value: "11h", className: "w-[32.47px]" },
//   { value: "38m", className: "flex-1" },
//   { value: "54s", className: "w-[31.01px]" },
// ];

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
    <div className="relative w-full overflow-hidden bg-black">
      {/* <img
        className="top-[13303px] left-[calc(50.00%_-_720px)] h-[944px] absolute w-[1440px]"
        alt="Light"
        src="/light.png"
      /> */}

      <div className="fixed top-0 left-0 z-50 flex flex-col items-start w-full">
        <AlertBar />

        <nav
          className="flex items-center justify-between px-1 sm:px-8 md:px-12 lg:px-[100px] py-3
             w-full z-50 bg-[#ffffff0d] backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <img
              src="/HK-LOGO.png"
              alt="Frame"
              className="w-[120px] sm:w-[160px] md:w-[180px] h-auto object-contain"
              width={180}
              height={50}
            />
          </div>

          {/* Buttons - horizontal on all screens */}
          <div className="flex items-center gap-1 sm:gap-4">
            {/* WhatsApp Button */}
            {/* <button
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
                className="w-4 sm:w-5 h-[17px] sm:h-[20px]"
                alt="Chat Icon"
                src="/whatsapp.png"
              />
              <span className="font-bold text-[9px] sm:text-sm md:text-base  transition text-[#eeeeee] whitespace-nowrap">
                Let’s Chat
              </span>

        
              <div
                className="absolute top-2 left-[-3.5rem] w-[80px] h-[60px] sm:w-[98px] sm:h-[70px]
                            rounded-[49px/35px] bg-[#d9d9d9] blur-[24px] sm:blur-[27px]"
              />
            </button> */}

            {/* Schedule Meeting Button */}
            <button
              onClick={() => setShowCalendly(true)}
              className="flex items-center justify-center px-3 sm:px-6 py-2
                       border border-white/20 hover:bg-white/10 rounded-lg
                       text-white font-medium text-[9px] sm:text-sm md:text-base whitespace-nowrap transition"
            >
              Book a Free Consultation!
            </button>
          </div>
        </nav>
      </div>

      <div className="relative w-full pt-[79px]">
        <HeroBannerSection />
        <TestimonialsSection />
        <UserExperienceSection />
        <div className="mx-4">
          <LayoutWrapperSection />
        </div>

        <div className="relative w-full">
          <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20 py-10 lg:py-20">
            <div className="relative w-full max-w-[585px] mx-auto">
              <img
                className="w-full h-auto object-contain"
                alt="Group"
                src="/Group691314573.png"
              />
            </div>
          </div>
        </div>

        <FrameContainerSection />
        <PricingPlansSection />
        {/* <ContentFrameSection /> */}
        <SpecialistServicesSection />
        <ComponentNodeSection />
        <GeneralSection />
        <FrequentlyAskedQuestionsSection />
        <MainContentSection />
        <SiteFooterSection />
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

      </div>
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
          src="/public/whatsapP.webp"
          alt="WhatsApp"
          className="w-12 h-12 sm:w-20 sm:h-20"
          width={100}
          height={100}
        />
      </a>
    </div>
  );
};
