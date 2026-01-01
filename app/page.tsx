'use client'

import { useState, lazy, Suspense } from "react";
import Image from "next/image";
import AlertBar from "../src/components/AlertBar";

// Load critical above-the-fold sections immediately
import { HeroBannerSection } from "../src/screens/Desktop/sections/HeroBannerSection";
import { TestimonialsSection } from "../src/screens/Desktop/sections/TestimonialsSection";

// Lazy load below-the-fold sections for better performance
const UserExperienceSection = lazy(() => import("../src/screens/Desktop/sections/UserExperienceSection").then(m => ({ default: m.UserExperienceSection })));
const LayoutWrapperSection = lazy(() => import("../src/screens/Desktop/sections/LayoutWrapperSection").then(m => ({ default: m.LayoutWrapperSection })));
const FrameContainerSection = lazy(() => import("../src/screens/Desktop/sections/FrameContainerSection").then(m => ({ default: m.FrameContainerSection })));
const PricingPlansSection = lazy(() => import("../src/screens/Desktop/sections/PricingPlansSection").then(m => ({ default: m.PricingPlansSection })));
const SpecialistServicesSection = lazy(() => import("../src/screens/Desktop/sections/SpecialistServicesSection").then(m => ({ default: m.SpecialistServicesSection })));
const ComponentNodeSection = lazy(() => import("../src/screens/Desktop/sections/ComponentNodeSection").then(m => ({ default: m.ComponentNodeSection })));
const GeneralSection = lazy(() => import("../src/screens/Desktop/sections/GeneralSection").then(m => ({ default: m.GeneralSection })));
const FrequentlyAskedQuestionsSection = lazy(() => import("../src/screens/Desktop/sections/FrequentlyAskedQuestionsSection").then(m => ({ default: m.FrequentlyAskedQuestionsSection })));
const MainContentSection = lazy(() => import("../src/screens/Desktop/sections/MainContentSection").then(m => ({ default: m.MainContentSection })));
const SiteFooterSection = lazy(() => import("../src/screens/Desktop/sections/SiteFooterSection").then(m => ({ default: m.SiteFooterSection })));
const Modal = lazy(() => import("../src/components/ui/Modal").then(m => ({ default: m.Modal })));

// Loading fallback component
const SectionLoader = () => (
  <div className="w-full py-20 flex items-center justify-center">
    <div className="animate-pulse text-white/50">Loading...</div>
  </div>
);

export default function Home() {
  const [showCalendly, setShowCalendly] = useState(false);

  return (
    <div className="relative w-full overflow-hidden bg-black">
      <div className="fixed top-0 left-0 z-50 flex flex-col items-start w-full">
        <AlertBar />

        <nav
          className="flex items-center justify-between px-1 sm:px-8 md:px-12 lg:px-[100px] py-3 w-full z-50 bg-[#ffffff0d] backdrop-blur-md"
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
              className="relative flex items-center justify-center px-3 sm:px-6 py-2 rounded-lg border border-white/20 text-white font-medium text-[9px] sm:text-sm md:text-base whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#6d05fe]/20 hover:bg-[#6d05fe]/60 active:scale-[0.97]"
            >
              Book a Free Consultation!
            </button>

          </div>
        </nav>
      </div>

      <div className="relative w-full pt-[79px]">
        <HeroBannerSection />
        <TestimonialsSection />

        <Suspense fallback={<SectionLoader />}>
          <UserExperienceSection />
        </Suspense>

        <div className="mx-4">
          <Suspense fallback={<SectionLoader />}>
            <LayoutWrapperSection />
          </Suspense>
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
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <Suspense fallback={<SectionLoader />}>
          <FrameContainerSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <PricingPlansSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <SpecialistServicesSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ComponentNodeSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <GeneralSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <FrequentlyAskedQuestionsSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <MainContentSection />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <SiteFooterSection />
        </Suspense>

        <Suspense fallback={null}>
          <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
            <iframe
              src="https://calendly.com/numair-swiftnine/30min"
              width="100%"
              height="850"
              allowFullScreen
              className="rounded-b-xl"
            ></iframe>
          </Modal>
        </Suspense>

      </div>

      {/* Floating WhatsApp Button with CSS Animation */}
      <style jsx>{`
        @keyframes whatsappBounce {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-15px); }
          50% { transform: translateY(-30px); }
          75% { transform: translateY(-15px); }
        }
        .whatsapp-float {
          animation: whatsappBounce 0.6s ease-in-out;
          animation-delay: 3s;
          animation-iteration-count: 1;
        }
        .whatsapp-float:hover {
          animation: whatsappBounce 0.6s ease-in-out infinite;
        }
      `}</style>
      <a
        href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          // Track analytics
          if (typeof window !== "undefined" && (window as any).gtag) {
            (window as any).gtag("event", "contact_button_click", {
              event_category: "engagement",
              event_label: "Claim HK Company",
            });
          }
          if (typeof window !== "undefined" && (window as any).fbq) {
            (window as any).fbq("track", "Contact");
          }
        }}
        className="whatsapp-float fixed bottom-5 right-5 sm:bottom-8 sm:right-8 text-white rounded-full shadow-lg transition-all duration-300 z-[1000] flex items-center justify-center hover:scale-110"
      >
        <Image
          src="/whatsapP.webp"
          alt="WhatsApp"
          className="w-12 h-12 sm:w-20 sm:h-20"
          width={100}
          height={100}
          loading="lazy"
        />
      </a>
    </div>
  );
}
