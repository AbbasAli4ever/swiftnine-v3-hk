import React from "react";
import Image from "next/image";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const processSteps = [
  {
    number: 1,
    duration: "3-5 days",
    title: "Hong Kong Company Formation",
    description:
      "We handle your complete Hong Kong Limited company setup with proper business registration, ensuring compliance with local regulations and positioning you for financial services approval.",
    position: "bottom",
  },
  {
    number: 2,
    duration: "2-3 days",
    title: "Business Address & Compliance Setup",
    description:
      "We secure a legitimate Hong Kong business address that satisfies banking and PSP requirements, plus handle all compliance documentation for smooth approvals.",
    position: "top",
  },
  {
    number: 3,
    duration: "2-5 days",
    title: "PayPal HK Verified Account",
    description:
      "We complete PayPal Hong Kong setup with proper verification and insider approval tactics, giving you access to PayPal's global payment network from Hong Kong.",
    position: "bottom",
  },
  {
    number: 4,
    duration: "3-7 days",
    title: "Airwallex Multi-Currency Account",
    description:
      "We open your Airwallex business account with proper documentation, enabling seamless multi-currency operations and global payment processing capabilities.",
    position: "top",
  },
  {
    number: 5,
    duration: "5-10 days",
    title: "Ocean Payment Merchant Setup",
    description:
      "We activate your Ocean Payment merchant account with insider knowledge of their approval process, ensuring smooth underwriting and rapid account activation.",
    position: "bottom",
  },
];

const benefits = [
  "Unlimited transaction volume",
  "Multi-currency operations",
  "Instant fund access",
  "100% Compliant & Secure",
];

export const FrameContainerSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-12 sm:gap-16 md:gap-20 lg:gap-[83px] py-8 sm:py-12 md:py-16">
      <div className="flex flex-col items-center gap-6 sm:gap-8 md:gap-10 w-full max-w-[1343px] px-4 sm:px-6 md:px-8">
        <header className="flex flex-col items-start gap-4 sm:gap-5 md:gap-[19.31px] w-full">
          <div className="flex flex-col items-center w-full">
            <h2 className="items-center justify-center w-full [font-family:'Inter',Helvetica]  font-bold text-[26px] leading-[34px] text-transparent  sm:text-[36px] md:text-[42px] lg:text-[48px] xl:text-[56px] text-center tracking-[-1.45px] sm:leading-[42px] md:leading-[50px] lg:leading-[58px] xl:leading-[64.9px] px-2">
              <span className="tracking-[-0.81px] bg-gradient-to-r  from-[rgba(146,67,255,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent ">
                We Take You From Zero to a
                <br />
                Fully{" "}
              </span>
              <span className="[font-family:'Inter',Helvetica] text-zinc-50 tracking-[-0.81px]">
                Activated Hong Kong PSP
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-center w-full">
            <p className="flex items-center justify-center w-full max-w-[840px] [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-base md:text-lg lg:text-xl text-center tracking-[0] leading-5 sm:leading-6 px-2">
              A Hong Kong PSP setup is a compliance maze... strict rules,
              banking barriers, and hidden requirements that most entrepreneurs
              aren't prepared for.
            </p>
          </div>
        </header>

        {/* Mobile/Tablet Timeline - Vertical Layout */}
        <div className="flex lg:hidden flex-col w-full gap-6">
          {processSteps.map((step) => (
            <Card key={step.number} className="w-full bg-[#1d1c20] rounded-2xl border-0">
              <CardContent className="flex flex-col items-center gap-1 lg:gap-4 p-4 sm:p-6">
                {/* <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center flex-shrink-0">
                    <span className="[font-family:'Inter',Helvetica] font-bold text-white text-sm sm:text-base">
                      {step.number}
                    </span>
                  </div>
                  <div className="relative">
                    <Image                       className="w-16 h-8 sm:w-20 sm:h-9"
                      alt="Duration badge"
                      src="/chatdown.svg"
                    width={800} height={600} />
                    <span className="absolute top-1 sm:top-1.5 left-2 sm:left-3 [font-family:'Inter',Helvetica] font-semibold text-white text-xs sm:text-sm whitespace-nowrap">
                      {step.duration}
                    </span>
                  </div>
                </div> */}
<div className="flex flex-col sm:flex-row items-center sm:items-center gap-0 sm:gap-4">
  {/* STEP NUMBER CIRCLE */}
  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-solid border-[#33234d]
    bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)]
    flex items-center justify-center flex-shrink-0
  ">
    <span className="[font-family:'Inter',Helvetica] font-bold text-white text-sm sm:text-base">
      {step.number}
    </span>
  </div>

  {/* DURATION BADGE */}
  <div className="relative order-2 sm:order-none">
    <Image       className="w-16 h-8 sm:w-20 sm:h-9"
      alt="Duration badge"
      src="/chatdown.svg"
    width={800} height={600} />
    <span className="
      absolute
      top-1 sm:top-1.5
      left-2 sm:left-3
      [font-family:'Inter',Helvetica]
      font-semibold
      text-white
      text-xs sm:text-sm
      whitespace-nowrap
    ">
      {step.duration}
    </span>
  </div>
</div>

                <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-base sm:text-lg text-center leading-6">
                  {step.title}
                </h3>

                <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-[15.5px] text-center leading-5">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}

          {/* Mission Accomplished Card for Mobile */}
          <Card className="w-full bg-[#1d1c20] rounded-2xl border-0">
            <CardContent className="flex flex-col items-center gap-4 p-4 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center flex-shrink-0">
                  <span className="[font-family:'Inter',Helvetica] font-bold text-white text-sm sm:text-base">
                    6
                  </span>
                </div>
              </div>

              <Image                 className="w-16 h-16 sm:w-20 sm:h-20"
                alt="Mission accomplished shield"
                src="/freepik--two-overlapping-luxury-security-shields-front-shie--566.png"
              width={800} height={600} />

              <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-base sm:text-lg text-center">
                Mission Accomplished!
              </h3>

              <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-[15.5px] text-center leading-5">
                Your Hong Kong PSP Empire is Active. Now You Have Access To:
              </p>

              <div className="flex flex-col items-start gap-2">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-base">
                      ✓
                    </span>
                    <span className="opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-[15px]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Desktop Timeline - Horizontal Layout */}
        <div className="hidden lg:block relative w-full max-w-[1347px] h-[636.57px]">
          <Image             className="absolute top-[364px] left-1/2 -translate-x-1/2 w-[1142px] h-px object-cover"
            alt="Timeline connector"
            src="/line.svg"
          width={800} height={600} />

          <div className="absolute top-0 right-0 w-[238px] h-[298px]">
            <Card className="w-full h-full bg-[#1d1c20] rounded-[10px] border-0">
              <CardContent className="flex flex-col items-center gap-4 p-2">
                <Image                   className="w-[70px] h-[70px]"
                  alt="Mission accomplished shield"
                  src="/freepik--two-overlapping-luxury-security-shields-front-shie--566.png"
                width={800} height={600} />

                <h3 className="flex items-center justify-center w-[214px] [font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                  Mission Accomplished!
                </h3>

                <div className="flex flex-col items-center gap-[5px] w-full">
                  <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
                    Your Hong Kong PSP Empire is Active. Now You Have Access To:
                  </p>

                  <div className="flex flex-col items-start gap-[5px]">
                    {benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex justify-center gap-[5px] items-start"
                      >
                        <span className="flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-green-400 text-base text-center tracking-[0] leading-6">
                          ✓
                        </span>
                        <span className="flex items-center justify-center opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-[15px] text-center tracking-[0] leading-6 whitespace-nowrap">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* <Image                   className="absolute top-[190px] left-[-439px] w-[850px] h-[362px]"
                  alt="Background decoration"
                  src="/rectangle-13.svg"
                width={800} height={600} /> */}

                {/* <Image                   className="absolute top-[-4148px] left-[-1156px] w-[297px] h-[829px]"
                  alt="Background decoration"
                  src="/rectangle-10.svg"
                width={800} height={600} /> */}
              </CardContent>
            </Card>
          </div>

          <div className="absolute top-[335px] right-[40px] w-[60px] h-[60px] rounded-full border-[6px] border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center">
            <span className="[font-family:'Inter',Helvetica] font-bold text-white text-base tracking-[-0.64px] leading-6">
              6
            </span>
          </div>

          {processSteps.map((step, index) => {
      const desktopPositions = [
  { left: "0px", top: "295px" },   // Step 1
  { left: "229px", top: "131px" }, // Step 2
  { left: "443px", top: "295px" }, // Step 3
  { left: "674px", top: "131px" }, // Step 4
  { left: "924px", top: "295px" }, // Step 5
];



            return (
              <div
                key={step.number}
                className="absolute flex flex-col items-center gap-6"
            style={{
  left: desktopPositions[index].left,
  top: desktopPositions[index].top,
  width: step.number === 5 ? "234px" : "214px",
}}

              >
                {step.position === "bottom" && (
                  <>
                    <div className="flex flex-col items-start gap-2.5">
                      <div className="relative w-20 h-[35.26px]">
                        <Image                           className="absolute top-0 left-0 w-[78px] h-[35px]"
                          alt="Duration badge"
                          src="/chatdown.svg"
                        width={800} height={600} />
                        <span className="absolute top-[5px] left-[11px] h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>

                      <div className="w-[60px] h-[60px] rounded-full border-[6px] border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center">
                        <span className="[font-family:'Inter',Helvetica] font-bold text-white text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-center w-full gap-4">
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>

                      <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                    </div>
                  </>
                )}

                {step.position === "top" && (
                  <>
                    <div className="flex flex-col items-center w-full gap-4">
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Inter',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>

                      <p className="flex items-center justify-center w-full [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-[13px] ">
                      <div className="w-[60px] h-[60px] rounded-full border-[6px] border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center">
                        <span className="[font-family:'Inter',Helvetica] font-bold text-white text-base tracking-[-0.64px] leading-6">
                          {step.number}
                        </span>
                      </div>

                      <div className="relative w-20 h-[35.26px]">
                        <Image                           className="absolute top-0 left-0 w-[78px] h-[35px]"
                          alt="Duration badge"
                          src="/union-1.svg"
                        width={800} height={600} />
                        <span className="absolute top-2.5 left-[11px] h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-bold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 sm:gap-4 w-full max-w-[1343px] px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-center w-full gap-3">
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
            <div className="hidden sm:block absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px]" />
            <span className="relative [font-family:'Inter',Helvetica] font-medium  text-white text-sm sm:text-base md:text-lg tracking-[-0.36px] leading-6 sm:leading-7 text-center">
              Start Your Hong Kong PSP Setup
            </span>
          </Button>
        </div>

        <div className="inline-flex items-start w-full sm:w-auto justify-center">
          <div className="inline-flex h-auto sm:h-10 items-center gap-2 px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)]">
            <span className="flex items-center justify-center opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-xs sm:text-sm md:text-[15px] text-center tracking-[0] leading-5 sm:leading-6">
              Complete Hong Kong PSP setup - €4000 investment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
