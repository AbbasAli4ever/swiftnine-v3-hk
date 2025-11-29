import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const features = [
  { text: "Backed by insiders" },
  { text: "Backed by insiders" },
  { text: "Trusted by 7‑figure businesses" },
];

export const LayoutWrapperSection = (): JSX.Element => {
  return (
    <section className="relative w-full max-w-[1200px] mx-auto bg-[#1d1c20] rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] py-16">
      <div className="flex flex-col w-full max-w-[974px] mx-auto items-center gap-10 px-4">
        <div className="flex flex-col items-center gap-[19px] w-full">
          <Badge className="px-3 py-2 bg-[#4ade801a] border-green-400 inline-flex items-center gap-1.5 rounded-[48px] border border-solid">
            <img
              className="relative flex-[0_0_auto]"
              alt="Frame"
              src="/frame.svg"
            />
            <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-green-400 text-base text-center tracking-[0] leading-[17.6px] whitespace-nowrap">
              Smart Strategy
            </span>
          </Badge>
        </div>
   <h2 className="w-full max-w-[1002px] [font-family:'Inter',Helvetica] font-normal text-transparent text-[40px] text-center tracking-[0] leading-[47.6px]">
            <span className="bg-gradient-to-r from-[rgba(74,222,128,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent ">
              Smart entrepreneurs don’t play roulette with 
              <br />
            Stripe. They choose a Hong Kong PSP setup 
              <br />
              engineered by insiders for guaranteed reliability.
               <br />
            </span>
          
          </h2>
        <div className="flex flex-col items-center w-full gap-4">
          <div className="flex items-center justify-center w-full gap-3">
            <Button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#6d05fe] rounded-xl overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] hover:bg-[#6d05fe] relative">
              <div className="absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px]" />
              <span className="relative [font-family:'Figtree',Helvetica] font-semibold text-[#ffffff] text-lg tracking-[-0.36px] leading-7 whitespace-nowrap">
                Escape Stripe/PayPal/Shopify Bans – Unlock a Stable PSP Setup
              </span>
            </Button>
          </div>

          <div className="inline-flex items-start">
            {features.map((feature, index) => (
              <Badge
                key={index}
                variant="outline"
                className={`h-10 inline-flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 bg-transparent ${index > 0 ? "ml-[-18px]" : ""}`}
              >
                <span className="[font-family:'Figtree',Helvetica] font-normal text-green-400 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                  ✓
                </span>
                <span className="opacity-90 [font-family:'Figtree',Helvetica] font-normal text-zinc-50 text-[15px] text-center tracking-[0] leading-6 whitespace-nowrap">
                  {feature.text}
                </span>
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <img
        className="absolute top-[366px] left-[-100px] w-[891px] h-[366px]"
        alt="Rectangle"
        src="/GreenRectangle2.svg"
      />

      <img
        className="absolute top-[372px] left-[358px] w-[1071px] h-[380px]"
        alt="Rectangle"
        src="/GreenRectangle.svg"
      />
    </section>
  );
};
