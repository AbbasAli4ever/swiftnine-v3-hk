'use client'

import React from "react";
import { Button } from "../src/components/ui/button";
import { useState, lazy, Suspense, useEffect } from "react";
import { ComponentNodeSection } from "../src/screens/Desktop/sections/ComponentNodeSection";
import { ContentFrameSection } from "../src/screens/Desktop/sections/ContentFrameSection";
import { FrameContainerSection } from "../src/screens/Desktop/sections/FrameContainerSection";
import { FrequentlyAskedQuestionsSection } from "../src/screens/Desktop/sections/FrequentlyAskedQuestionsSection";
import { GeneralSection } from "../src/screens/Desktop/sections/GeneralSection";
import { HeroBannerSection } from "../src/screens/Desktop/sections/HeroBannerSection";
import { LayoutWrapperSection } from "../src/screens/Desktop/sections/LayoutWrapperSection";
import { MainContentSection } from "../src/screens/Desktop/sections/MainContentSection";
import { PricingPlansSection } from "../src/screens/Desktop/sections/PricingPlansSection";
import { SiteFooterSection } from "../src/screens/Desktop/sections/SiteFooterSection";
import { SpecialistServicesSection } from "../src/screens/Desktop/sections/SpecialistServicesSection";
import { TestimonialsSection } from "../src/screens/Desktop/sections/TestimonialsSection";
import { UserExperienceSection } from "../src/screens/Desktop/sections/UserExperienceSection";
import AlertBar from "../src/components/AlertBar";
import { Modal } from "../src/components/ui/Modal";
import { gsap } from "gsap";
import Image from "next/image";

export default function Home() {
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
      <div className="fixed top-0 left-0 z-50 flex flex-col items-start w-full">
        <AlertBar />

        <nav
          className="flex items-center justify-between px-1 sm:px-8 md:px-12 lg:px-[100px] py-3
             w-full z-50 bg-[#ffffff0d] backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <Image
              src="/HK-LOGO.png"
              alt="Frame"
              className="w-[120px] sm:w-[160px] md:w-[180px] h-auto object-contain"
              width={180}
              height={50}
              priority
            />
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <button
  onClick={() => setShowCalendly(true)}
  className="
    relative
    flex items-center justify-center
    px-3 sm:px-6 py-2
    rounded-lg
    border border-white/20
    text-white
    font-medium
    text-[9px] sm:text-sm md:text-base
    whitespace-nowrap

    transition-all duration-300 ease-out
    hover:-translate-y-0.5
    hover:border-[#6d05fe]/20
    hover:bg-[#6d05fe]/60
   
    active:scale-[0.97]
  "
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
              <Image
                className="w-full h-auto object-contain"
                alt="Group"
                src="/Group691314573.png"
                width={585}
                height={400}
              />
            </div>
          </div>
        </div>

        <FrameContainerSection />
        <PricingPlansSection />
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
     target="_blank"
        rel="noopener noreferrer"
       onClick={() => {
                      // ✅ Google Analytics event (if gtag is available)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).gtag
                      ) {
                        (window as any).gtag("event", "contact_button_click", {
                          event_category: "engagement",
                          event_label: "Claim HK Company",
                        });
                      }

                      // ✅ Meta Pixel tracking (optional — if you use Facebook Pixel)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).fbq
                      ) {
                        (window as any).fbq("track", "Contact");
                      }

                      // ✅ Open WhatsApp link in a new tab
                      window.open(
                        "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
                        "_blank"
                      );
                    }}
        className="whatsapp-float fixed bottom-5 right-5 sm:bottom-8 sm:right-8 text-white rounded-full shadow-lg transition-all duration-300 z-[1000] flex items-center justify-center"
      >
        <Image
          src="/whatsapP.webp"
          alt="WhatsApp"
          className="w-12 h-12 sm:w-20 sm:h-20"
          width={100}
          height={100}
        />
      </a>
    </div>
  );
}
