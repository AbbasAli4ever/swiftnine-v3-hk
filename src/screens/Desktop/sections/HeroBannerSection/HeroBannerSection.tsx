import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const featureBadges = [
  {
    text: "Insider‑backed Hong Kong setup",
  },
  {
    text: "Verified HK PayPal – world's most stable",
  },
  {
    text: "Proven structure trusted by 7 figures businesses",
  },
];

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[22px] px-0 py-16 relative">
      <img
        className="absolute top-0 left-0 w-full h-[1054px] object-cover"
        alt="Light"
        src="/light-1.png"
      />

      <img
        className="relative w-full h-[338px] object-contain"
        alt="Illustration"
        src="/illustration.svg"
      />

      <div className="flex flex-col items-center gap-10 relative w-full">
        <div className="gap-6 flex flex-col items-center relative w-full">
          <Badge className="inline-flex items-center justify-center gap-2.5 px-4 py-1.5 bg-[#ffffff0f] rounded-[160px] border-0 hover:bg-[#ffffff0f]">
            <div className="relative w-[26px] h-[26px] bg-[url(/ellipse-157.png)] bg-cover bg-[50%_50%]" />
            <span className="[font-family:'Inter',Helvetica] text-[#ffffff] text-base text-center tracking-[-0.32px] leading-8 whitespace-nowrap font-normal">
              2500+ Stores Processing Millions Monthly Through Our HK Setups
            </span>
          </Badge>

          <div className="flex flex-col gap-6 w-full items-start">
            <div className="flex flex-col items-start gap-4 w-full">
              <h1 className="w-full bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text  [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[78px] text-center tracking-[-3.12px] leading-[90px]">
                <span className="font-bold  tracking-[-2.43px]">
                  Hong Kong&apos;s Most Secure
                  <br />
                </span>
                <span className="[font-family:'Jomolhari',Helvetica] tracking-[-2.43px]">
                  Payment Processing
                </span>
                <span className="font-bold  tracking-[-2.43px]">
                  {" "}
                  Setup
                </span>
              </h1>
            </div>
            <div className="item-center text-center mx-auto">
              <p className="text-[#99A0AE] text-[22px] font-light">

                Escape bans, frozen funds & random reviews from Stripe & other weak processors.
              </p>
              <p className="text-[rgba(109,5,254,1)] text-[22px] font-light">Thanks to our insiders, access a Hong Kong PSP recognized for unmatched stability</p>
            </div>

            <div className="flex flex-col items-center gap-3 w-full">
              <div className="inline-flex h-10 items-center gap-4">
                {featureBadges.slice(0, 2).map((badge, index) => (
                  <Badge
                    key={index}
                    className="h-full bg-[#1d1c20b2] inline-flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 hover:bg-[#1d1c20b2]"
                  >
                    <span className="[font-family:'Figtree',Helvetica] font-normal text-green-400 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                      ✓
                    </span>
                    <span className="opacity-90 [font-family:'Figtree',Helvetica] font-normal text-zinc-50 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                      {badge.text}
                    </span>
                  </Badge>
                ))}
              </div>

              <Badge className="h-10 bg-[#1d1c20b2] inline-flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 hover:bg-[#1d1c20b2]">
                <span className="[font-family:'Figtree',Helvetica] font-normal text-green-400 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                  ✓
                </span>
                <span className="[font-family:'Figtree',Helvetica] font-normal text-zinc-50 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                  {featureBadges[2].text}
                </span>
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-5 w-full">
          <div className="flex w-full items-center justify-center gap-3">
            <Button className="inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-[#6d05fe] rounded-xl overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] hover:bg-[#6d05fe] relative">
              <div className="absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px]" />
              <span className="relative [font-family:'Figtree',Helvetica] font-semibold text-[#ffffff] text-base tracking-[-0.32px] leading-7 whitespace-nowrap">
                TALK TO A SPECIALIST NOW!
              </span>
            </Button>

            <Button className="inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-[#212121] rounded-xl overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] hover:bg-[#212121] relative">
              <div className="absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px]" />
              <span className="relative [font-family:'Figtree',Helvetica] font-semibold text-[#ffffff] text-base tracking-[-0.32px] leading-7 whitespace-nowrap">
                BOOK A FREE CONSULTATION!
              </span>
            </Button>
          </div>

          <div className="flex flex-col items-center w-full">
            <p className="[font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-sm text-center tracking-[0] leading-5">
              🔒 Secure Setup&nbsp;&nbsp;•&nbsp;&nbsp; 💳&nbsp;&nbsp;Card or
              Bank Transfer&nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp; ⚡ 7-Day
              Delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
