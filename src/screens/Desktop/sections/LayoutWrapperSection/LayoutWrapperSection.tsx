import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import Image from "next/image";

const features = [
  { text: "Backed by insiders" },
  { text: "Backed by insiders" },
  { text: "Trusted by 7‑figure businesses" },
];

export const LayoutWrapperSection = () => {
  return (
    <section className="relative w-full max-w-[1200px] mx-auto bg-[#1d1c20] rounded-2xl md:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
     
     
      <div className="flex flex-col w-full max-w-[974px] mx-auto items-center gap-6 md:gap-8 lg:gap-10">
        <div className="flex flex-col items-center gap-4 md:gap-[19px] w-full">
          <Badge className="px-3 py-2 bg-[#4ade801a] border-green-400 inline-flex items-center gap-1.5 rounded-[48px] border border-solid">
            <Image
              className="relative flex-[0_0_auto] w-4 h-4"
              alt="Frame"
              src="/frame.svg"
              width={16}
              height={16}
            />
            <span className="[font-family:'Inter',Helvetica] font-semibold text-green-400 text-sm md:text-base text-center tracking-[0] leading-[17.6px] whitespace-nowrap">
              Smart Strategy
            </span>
          </Badge>
        </div>
        <h2 className="w-full max-w-[1002px] [font-family:'Inter',Helvetica]  text-transparent font-bold text-[26px] sm:text-3xl md:text-[36px] lg:text-[40px] text-center tracking-[0] leading-[34px] md:leading-[47.6px] px-2">
          <span className="bg-gradient-to-r from-[rgba(74,222,128,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent">
            Smart entrepreneurs don't play roulette with{" "}
            <span className="hidden md:inline"><br /></span>
            Stripe. They choose a Hong Kong PSP setup{" "}
            <span className="hidden md:inline"><br /></span>
            engineered by insiders for guaranteed reliability.
          </span>
        </h2>
        <div className="flex flex-col items-center w-full gap-4 md:gap-4">
          <div className="flex items-center justify-center w-full">
            <Button
             onClick={() => {
    // ✅ Google Analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "contact_button_click", {
        event_category: "engagement",
        event_label: "Claim HK Company",
      });
    }

    // ✅ Meta Pixel
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "Contact");
    }

    // ✅ Detect UTM source
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");

    // ✅ WhatsApp message logic
    const whatsappUrl =
      utmSource === "google"
        ? "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team%2C%20I%20found%20you%20on%20Google!%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
        : "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions";

    // ✅ Open WhatsApp
    window.open(whatsappUrl, "_blank");
  }}
                    className="
    relative
    w-full sm:w-auto
    inline-flex items-center justify-center gap-2
    px-3 sm:px-7 py-2.5 sm:py-6
    rounded-xl
    bg-[#6d05fe]
    text-white
    font-bold
    overflow-hidden

    shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]

    transition-all duration-300 ease-out
    hover:scale-[1.03]
    hover:-translate-y-1
    hover:shadow-[0_12px_30px_rgba(109,5,254,0.45)]
    hover:bg-gradient-to-r hover:from-[#7f2bff] hover:to-[#5b00e6]
    active:scale-[0.98]
  ">
              <div className="absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px] hidden sm:block" />
              <span className="relative [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-[11px] lg:text-[17px] tracking-[-0.36px] leading-tight sm:leading-7 text-center sm:whitespace-nowrap">
                Escape Stripe/PayPal/Shopify Bans – Unlock a Stable PSP Setup
              </span>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-2 lg:gap-7 md:inline-flex md:items-start">
            {features.map((feature, index) => (
              <Badge
                key={index}
                variant="outline"
                className={`h-auto md:h-10 inline-flex bg-[#29292a] items-center gap-2 px-3 md:px-4 lg:py-2 py-0 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0  ${index > 0 ? "md:ml-[-18px]" : ""}`}
              >
                <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-sm md:text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                  ✓
                </span>
                <span className="opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-xs md:text-[15px] text-center tracking-[0] leading-6 whitespace-nowrap">
                  {feature.text}
                </span>
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Image
        className="absolute top-[366px] left-[-100px] w-[891px] h-[366px] hidden lg:block opacity-50"
        alt="Rectangle"
        src="/GreenRectangle2.svg"
        width={891}
        height={366}
      />

      <Image
        className="absolute top-[372px] left-[358px] w-[1071px] h-[380px] hidden lg:block opacity-50"
        alt="Rectangle"
        src="/GreenRectangle.svg"
        width={1071}
        height={380}
      />
    </section>
  );
};
