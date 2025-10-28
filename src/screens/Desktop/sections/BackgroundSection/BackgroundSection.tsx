import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const issues = [
  { text: "Lost sales from payment processor issues" },
  { text: "Stress wondering if today's the day you get banned" },
  { text: "Competitors taking your market share" },
  { text: "Money locked in frozen accounts" },
  { text: "20-40% in unnecessary taxes" },
];

export const BackgroundSection = (): JSX.Element => {
  return (
    <section className="relative container flex justify-center w-full overflow-hidden rounded-3xl">
      {/* Background Image */}
      <img
  className="absolute object-cover w-full h-screen -translate-x-1/2 left-1/2 sm:h-auto"
  alt="Rectangle"
  src="/redbg.png"
/>

      <Card className="relative z-10 border-none bg-transparent w-full max-w-[1440px]">
        <CardContent className="flex flex-col items-center w-full gap-10 px-5 py-12 sm:px-10 lg:px-16 sm:py-16 lg:py-20">
          
          {/* Header Section */}
          <div className="flex flex-col items-center w-full gap-4 text-center">
            <h2 className="font-['Inter'] font-medium text-white text-[28px] sm:text-[40px] lg:text-[56px] leading-tight tracking-[-0.03em]">
              The Hidden Cost of{" "}
              <span className="text-[#d03232]">Waiting</span>
            </h2>
            <p className="font-['Figtree'] font-normal text-zinc-400 text-[16px] sm:text-[20px] lg:text-[23.9px] leading-[26px] sm:leading-[32px] max-w-[700px]">
              Every day without proper protection costs you:
            </p>
          </div>

          {/* Issues Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 sm:gap-y-6 gap-x-8 w-full max-w-[900px]">
            {issues.map((issue, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="text-[#d03232] text-[18px] sm:text-[20px] lg:text-[22px]">
                  ❌
                </div>
                <p className="font-['Figtree'] text-zinc-400 text-[15px] sm:text-[18px] lg:text-[19px] leading-[24px] sm:leading-[28px]">
                  {issue.text}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Text */}
          <div className="flex flex-col items-center text-center gap-5 pt-8 border-t border-[#9767e433] w-full max-w-[900px]">
            <p className="font-['Figtree'] text-[#d03232] text-[20px] sm:text-[24px] lg:text-[28px] font-semibold leading-[28px] sm:leading-[33px]">
              One processor ban can cost you €10,000+
            </p>

            <p className="font-['Figtree'] text-zinc-400 text-[16px] sm:text-[20px] lg:text-[22px] font-semibold leading-[26px] sm:leading-[33px]">
              Our setup costs less than your monthly ad spend
            </p>

            <p className="font-['Figtree'] text-white text-[20px] sm:text-[26px] lg:text-[32px] font-semibold leading-[28px] sm:leading-[36px]">
              Which makes more sense?
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
