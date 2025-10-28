import React from "react";
import { Badge } from "../../../../components/ui/badge";

const steps = [
  {
    number: "1",
    description: "Click the button below and fill out our quick form",
  },
  {
    number: "2",
    description: "Choose your package and company name",
  },
  {
    number: "3",
    description: "Make payment (card or bank transfer)",
  },
  {
    number: "4",
    description: "Join our WhatsApp group for instant updates",
  },
  {
    number: "5",
    description: "Receive documents in 3-4 days",
  },
  {
    number: "6",
    description: "Start processing in 7-10 days",
  },
];

export const ContentSection = (): JSX.Element => {
  return (
    <section className="flex container flex-col items-center gap-[73px] py-0 w-full my-52 px-4 sm:px-0">
      <header className="flex flex-col items-start gap-[19.31px] w-full">
        <div className="flex flex-col items-center w-full">
          <h2 className="text-[32px] sm:text-[56px] leading-[40px] sm:leading-[57.9px] font-normal text-center tracking-[-1.45px] font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
            Start Your Hong Kong Setup
            <br className="hidden sm:block" />
            in 60 Seconds
          </h2>
        </div>

        <div className="flex flex-col items-center w-full">
          <p className="[font-family:'Segoe_UI_Symbol-Regular',Helvetica] font-normal text-zinc-400 text-[18px] sm:text-[24.1px] text-center tracking-[0] leading-[30px] sm:leading-[33.8px]">
            Here's Exactly What Happens Next:
          </p>
        </div>
      </header>

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-10 sm:gap-[22px] w-full justify-center">
        {/* Horizontal line only on desktop */}
        <img
          className="hidden sm:block absolute top-6 left-1/2 -translate-x-1/2 w-[1552px] h-px object-cover"
          alt="Line"
          src="/line.svg"
        />

        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-6 z-10 w-full sm:w-auto"
          >
            <Badge
              variant="outline"
              className="flex w-[60px] h-[60px] items-center justify-center rounded-full border-[6px] border-[#33234d] bg-[linear-gradient(180deg,#6D05FE_0%,#AD73FF_100%)] p-0"
            >
              <span className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-base tracking-[-0.64px] leading-6">
                {step.number}
              </span>
            </Badge>

            <div className="flex flex-col items-center gap-4 text-center">
              <p className="[font-family:'Figtree',Helvetica] font-normal text-[#dfdfdf] text-[16px] sm:text-lg tracking-[-0.72px] leading-[22px] max-w-[250px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
