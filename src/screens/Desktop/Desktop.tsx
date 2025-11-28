import React from "react";
import { Button } from "../../components/ui/button";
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

const timerSegments = [
  { value: "04d", className: "w-[32.7px]" },
  { value: "11h", className: "w-[32.47px]" },
  { value: "38m", className: "flex-1" },
  { value: "54s", className: "w-[31.01px]" },
];

export const Desktop = (): JSX.Element => {
  return (
    <div className="bg-black overflow-hidden w-full min-w-[1440px] relative">
      <img
        className="top-[13303px] left-[calc(50.00%_-_720px)] h-[944px] absolute w-[1440px]"
        alt="Light"
        src="/light.png"
      />

      <div className="flex flex-col w-[1440px] items-start fixed top-0 left-0 z-50">
        <div className="relative self-stretch w-full h-[31px] bg-[#fa2e4a] overflow-hidden">
          <div className="relative top-[calc(50.00%_-_18px)] left-[calc(50.00%_-_718px)] w-[1437px] h-9 flex gap-[11.5px]">
            <div className="flex mt-1 w-[430.39px] h-7 relative ml-[366.1px] items-center gap-2">
              <div className="relative w-[24.72px] h-7">
                <div className="absolute -top-px left-0 [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-7 whitespace-nowrap">
                  🔥
                </div>
              </div>

              <div className="flex h-5 items-start relative flex-1 grow">
                <div className="relative w-fit mt-[-1.00px] mr-[-8.33px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Avail 10% Black Friday discount on all our packages. Avail
                  within:
                </div>
              </div>
            </div>

            <div className="flex mt-[6.4px] w-[169.38px] h-[23.23px] relative items-center gap-[5.16px]">
              {timerSegments.map((segment, index) => (
                <React.Fragment key={index}>
                  <div
                    className={`flex flex-col ${segment.className} h-[23.23px] items-start pt-1.5 pb-0 px-[7.74px] relative bg-[#0f172b] rounded-[2.58px]`}
                  >
                    <div className="relative w-fit h-[10.55px]">
                      <div className="absolute top-px left-px [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[10.3px] tracking-[0] leading-[15.5px] whitespace-nowrap">
                        {segment.value}
                      </div>
                    </div>
                  </div>
                  {index < timerSegments.length - 1 && (
                    <div className="relative w-[2.24px] h-[15.49px]">
                      <div className="absolute -top-px left-px [font-family:'Arial-Regular',Helvetica] text-[#ffffff] text-[10.3px] leading-[15.5px] font-normal tracking-[0] whitespace-nowrap">
                        :
                      </div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <nav className="flex items-center justify-between px-[100px] py-3 relative self-stretch w-full flex-[0_0_auto] bg-[#ffffff0d] backdrop-blur-md backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12px)_brightness(100%)]">
          <img
            className="relative w-[223.71px] h-[28.02px]"
            alt="Hk payments"
            src="/hk-payments.png"
          />

          <div className="flex w-[714.65px] items-center justify-end gap-6 relative">
            <div className="inline-flex items-center gap-8 relative flex-[0_0_auto]">
              <Button className="inline-flex items-center justify-center gap-2.5 px-6 py-2.5 relative flex-[0_0_auto] bg-[#6c04fd] rounded-lg overflow-hidden hover:bg-[#5a03d4]">
                <img
                  className="relative w-6 h-[24.02px]"
                  alt="Frame"
                  src="/frame-1.svg"
                />

                <div className="relative w-fit [font-family:'Open_Sans',Helvetica] font-bold text-[#eeeeee] text-base tracking-[0.16px] leading-[19.2px] whitespace-nowrap">
                  Let Chat
                </div>

                <div className="top-2.5 -left-14 w-[98px] h-[70px] rounded-[49px/35px] absolute bg-[#d9d9d9] blur-[27px]" />
              </Button>
            </div>

            <Button className="inline-flex items-center justify-center gap-2 px-3.5 py-2 relative flex-[0_0_auto] bg-[#212121] rounded-xl overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] hover:bg-[#2a2a2a]">
              <div className="top-10 left-1 w-[326px] h-20 rounded-[163px/40px] absolute bg-[#d9d9d9] blur-[27px]" />

              <div className="inline-flex items-center justify-center px-1 py-0 relative flex-[0_0_auto]">
                <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Figtree',Helvetica] font-semibold text-[#ffffff] text-base tracking-[-0.32px] leading-7 whitespace-nowrap">
                  BOOK A FREE CONSULTATION!
                </div>
              </div>
            </Button>
          </div>
        </nav>
      </div>

      <div className="relative w-full pt-[79px]">
        <HeroBannerSection />
        <TestimonialsSection />

        <LayoutWrapperSection />
         <UserExperienceSection />

       
        <LayoutWrapperSection />

        <div className="relative w-full">
          <div className="relative mx-auto max-w-[1440px] px-[100px] py-20">
            <div className="relative w-[585px] h-[670px] mx-auto">
              <img
                className="absolute w-full h-full"
                alt="Group"
                src="/Group691314573.png"
              />
            </div>
          </div>
        </div>
        <FrameContainerSection />
        <PricingPlansSection />
        <ContentFrameSection />
        <SpecialistServicesSection />
        <ComponentNodeSection />
        <GeneralSection />
        <FrequentlyAskedQuestionsSection />

       
        <MainContentSection />

        <SiteFooterSection />
      </div>
    </div>
  );
};
