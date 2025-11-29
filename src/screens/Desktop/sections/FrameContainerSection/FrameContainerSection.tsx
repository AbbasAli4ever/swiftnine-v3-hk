import React from "react";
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
    duration: "3-7 days",
    title: "Airwallex Multi-Currency Account",
    description:
      "We open your Airwallex business account with proper documentation, enabling seamless multi-currency operations and global payment processing capabilities.",
    position: "top",
  },
  {
    number: 4,
    duration: "5-10 days",
    title: "Ocean Payment Merchant Setup",
    description:
      "We activate your Ocean Payment merchant account with insider knowledge of their approval process, ensuring smooth underwriting and rapid account activation.",
    position: "bottom",
  },
  {
    number: 5,
    duration: "2-5 days",
    title: "PayPal HK Verified Account",
    description:
      "We complete PayPal Hong Kong setup with proper verification and insider approval tactics, giving you access to PayPal's global payment network from Hong Kong.",
    position: "bottom",
  },
];

const benefits = [
  "Unlimited transaction volume",
  "Multi-currency operations",
  "Instant fund access",
  "100% Compliant & Secure",
];

export const FrameContainerSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-[83px] py-16">
      <div className="flex flex-col items-center gap-10 w-full max-w-[1343px] px-4">
        <header className="flex flex-col items-start gap-[19.31px] w-full">
          <div className="flex flex-col items-center w-full">
            <h2 className=" items-center justify-center w-full  [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] text-center tracking-[-1.45px] leading-[64.9px]">
              <span className=" tracking-[-0.81px] bg-gradient-to-r from-[rgba(146,67,255,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent ">
                We Take You From Zero to a<br />
                Fully{" "}
              </span>
              <span className="[font-family:'Jomolhari',Helvetica] text-zinc-50 tracking-[-0.81px]">
                Activated Hong Kong PSP
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-center w-full">
            <p className="flex items-center justify-center w-full max-w-[840px] [font-family:'Segoe_UI_Symbol-Regular',Helvetica] font-normal text-zinc-400 text-xl text-center tracking-[0] leading-6">
              A Hong Kong PSP setup is a compliance maze... strict rules,
              banking barriers, and hidden requirements that most entrepreneurs
              aren't prepared for.
            </p>
          </div>
        </header>

        <div className="relative w-full max-w-[1347px] h-[636.57px]">
          <img
            className="absolute top-[364px] left-1/2 -translate-x-1/2 w-[1142px] h-px object-cover"
            alt="Timeline connector"
            src="/line.svg"
          />

          <div className="absolute top-0 right-0 w-[238px] h-[298px]">
            <Card className="w-full h-full bg-[#1d1c20] rounded-[10px] border-0">
              <CardContent className="flex flex-col items-center gap-4 p-2">
                <img
                  className="w-[70px] h-[70px]"
                  alt="Mission accomplished shield"
                  src="/freepik--two-overlapping-luxury-security-shields-front-shie--566.png"
                />

                <h3 className="flex items-center justify-center w-[214px] [font-family:'Figtree',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                  Mission Accomplished!
                </h3>

                <div className="flex flex-col items-center gap-[5px] w-full">
                  <p className="flex items-center justify-center w-full [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
                    Your Hong Kong PSP Empire is Active. Now You Have Access To:
                  </p>

                  <div className="flex flex-col items-start gap-[5px]">
                    {benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex justify-center gap-[5px] items-start"
                      >
                        <span className="flex items-center justify-center [font-family:'Figtree',Helvetica] font-normal text-green-400 text-base text-center tracking-[0] leading-6">
                          ✓
                        </span>
                        <span className="flex items-center justify-center opacity-90 [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[15px] text-center tracking-[0] leading-6 whitespace-nowrap">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <img
                  className="absolute top-[190px] left-[-439px] w-[850px] h-[362px]"
                  alt="Background decoration"
                  src="/rectangle-13.svg"
                />

                <img
                  className="absolute top-[-4148px] left-[-1156px] w-[297px] h-[829px]"
                  alt="Background decoration"
                  src="/rectangle-10.svg"
                />
              </CardContent>
            </Card>
          </div>

          <div className="absolute top-[335px] right-[40px] w-[60px] h-[60px] rounded-full border-[6px] border-solid border-[#33234d] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] flex items-center justify-center">
            <span className="[font-family:'Inter',Helvetica] font-bold text-white text-base tracking-[-0.64px] leading-6">
              6
            </span>
          </div>

          {processSteps.map((step, index) => {
            const leftPositions = ["0px", "229px", "674px", "924px", "443px"];
            const topPositions =
              step.position === "bottom"
                ? ["295px", "", "", "291px", "297px"]
                : ["", "131px", "131px", "", ""];

            return (
              <div
                key={step.number}
                className="absolute flex flex-col items-center gap-6"
                style={{
                  left: leftPositions[index],
                  top:
                    step.position === "bottom"
                      ? topPositions[index]
                      : topPositions[index],
                  width: step.number === 5 ? "234px" : "214px",
                }}
              >
                {step.position === "bottom" && (
                  <>
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="relative w-20 h-[35.26px]">
                        <img
                          className="absolute top-0 left-0 w-[78px] h-[35px]"
                          alt="Duration badge"
                          src="/chatdown.svg"
                        />
                        <span className="absolute top-[5px] left-[11px] h-5 flex items-center justify-center [font-family:'Figtree',Helvetica] font-semibold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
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
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Figtree',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>

                      <p className="flex items-center justify-center w-full [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
                        {step.description}
                      </p>
                    </div>
                  </>
                )}

                {step.position === "top" && (
                  <>
                    <div className="flex flex-col items-center w-full gap-4">
                      <h3 className="flex items-center justify-center w-[178px] [font-family:'Figtree',Helvetica] font-bold text-[#dfdfdf] text-lg text-center tracking-[-0.72px] leading-6">
                        {step.title}
                      </h3>

                      <p className="flex items-center justify-center w-full [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[15.5px] text-center tracking-[-0.62px] leading-5">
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
                        <img
                          className="absolute top-0 left-0 w-[78px] h-[35px]"
                          alt="Duration badge"
                          src="/union-1.svg"
                        />
                        <span className="absolute top-2.5 left-[11px] h-5 flex items-center justify-center [font-family:'Figtree',Helvetica] font-bold text-white text-[15px] text-center tracking-[-0.60px] leading-5 whitespace-nowrap">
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

      <div className="flex flex-col items-center gap-4 w-full max-w-[1343px] px-4">
        <div className="flex items-center justify-center w-full gap-3">
          <Button className="relative inline-flex items-center justify-center gap-2 px-[54px] py-3 bg-[#6d05fe] rounded-xl overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] hover:bg-[#6d05fe]/90">
            <div className="absolute top-10 left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px]" />
            <span className="relative [font-family:'Figtree',Helvetica] font-semibold text-white text-lg tracking-[-0.36px] leading-7 whitespace-nowrap">
              Start Your Hong Kong PSP Setup
            </span>
          </Button>
        </div>

        <div className="inline-flex items-start">
          <div className="inline-flex h-10 items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)]">
            <span className="flex items-center justify-center opacity-90 [font-family:'Figtree',Helvetica] font-normal text-zinc-50 text-[15px] text-center tracking-[0] leading-6 whitespace-nowrap">
              Complete Hong Kong PSP setup - €4000 investment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
