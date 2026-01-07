'use client'

import { useState, Suspense } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

// ✅ Dynamic imports (no render-blocking CSS)
const UserExperienceSection = dynamic(
  () => import("../src/screens/Desktop/sections/UserExperienceSection")
    .then(m => m.UserExperienceSection),
  { ssr: false }
);

const LayoutWrapperSection = dynamic(
  () => import("../src/screens/Desktop/sections/LayoutWrapperSection")
    .then(m => m.LayoutWrapperSection),
  { ssr: false }
);

const FrameContainerSection = dynamic(
  () => import("../src/screens/Desktop/sections/FrameContainerSection")
    .then(m => m.FrameContainerSection),
  { ssr: false }
);

const PricingPlansSection = dynamic(
  () => import("../src/screens/Desktop/sections/PricingPlansSection")
    .then(m => m.PricingPlansSection),
  { ssr: false }
);

const SpecialistServicesSection = dynamic(
  () => import("../src/screens/Desktop/sections/SpecialistServicesSection")
    .then(m => m.SpecialistServicesSection),
  { ssr: false }
);

const ComponentNodeSection = dynamic(
  () => import("../src/screens/Desktop/sections/ComponentNodeSection")
    .then(m => m.ComponentNodeSection),
  { ssr: false }
);

const GeneralSection = dynamic(
  () => import("../src/screens/Desktop/sections/GeneralSection")
    .then(m => m.GeneralSection),
  { ssr: false }
);

const FrequentlyAskedQuestionsSection = dynamic(
  () => import("../src/screens/Desktop/sections/FrequentlyAskedQuestionsSection")
    .then(m => m.FrequentlyAskedQuestionsSection),
  { ssr: false }
);

const MainContentSection = dynamic(
  () => import("../src/screens/Desktop/sections/MainContentSection")
    .then(m => m.MainContentSection),
  { ssr: false }
);

const SiteFooterSection = dynamic(
  () => import("../src/screens/Desktop/sections/SiteFooterSection")
    .then(m => m.SiteFooterSection),
  { ssr: false }
);

const Modal = dynamic(
  () => import("../src/components/ui/Modal").then(m => m.Modal),
  { ssr: false }
);

// ✅ Lightweight fallback
const SectionSpacer = () => <div className="h-[200px]" />;

export default function HomeClient() {
  const [showCalendly, setShowCalendly] = useState(false);

  return (
    <>
      <Suspense fallback={<SectionSpacer />}>
        <UserExperienceSection />
      </Suspense>

      <div className="mx-4">
        <Suspense fallback={<SectionSpacer />}>
          <LayoutWrapperSection />
        </Suspense>
      </div>

      <div className="relative w-full">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20 py-10 lg:py-20">
          <div className="relative w-full max-w-[585px] mx-auto">
            <Image
              src="/Group691314573.png"
              alt="Group"
              width={585}
              height={400}
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <Suspense fallback={<SectionSpacer />}>
        <FrameContainerSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <PricingPlansSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <SpecialistServicesSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <ComponentNodeSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <GeneralSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <FrequentlyAskedQuestionsSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <MainContentSection />
      </Suspense>

      <Suspense fallback={<SectionSpacer />}>
        <SiteFooterSection />
      </Suspense>

      {/* Calendly modal – loaded ONLY after click */}
      {showCalendly && (
        <Suspense fallback={null}>
          <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
            <iframe
              src="https://calendly.com/numair-swiftnine/30min"
              width="100%"
              height="850"
              loading="lazy"
              className="rounded-b-xl"
            />
          </Modal>
        </Suspense>
      )}

      {/* WhatsApp Button */}
     <a
  href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
  target="_blank"
  rel="noopener noreferrer"
  className="
    fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[1000]
    animate-bounce
    hover:animate-none
  "
>
        <Image
          src="/whatsapP.webp"
          alt="WhatsApp"
          width={100}
          height={100}
          loading="eager"
          className="w-12 h-12 sm:w-20 sm:h-20"
        />
      </a>
    </>
  );
}
