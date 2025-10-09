import { CheckIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const cardsData = [
  {
    title: "THE ULTIMATE SAFE HAVEN",
    items: [
      {
        highlight: "ecosystem",
        text: "Separate ecosystem from US/EU payment processors",
        highlightPosition: "middle",
      },
      {
        highlight: "7X higher",
        text: "7X higher dispute tolerance than standard accounts",
        highlightPosition: "start",
      },
      {
        highlight: "eCommerce business",
        text: "Banks that understand eCommerce business models",
        highlightPosition: "middle",
      },
      {
        highlight: "protects business owners",
        text: "Legal system that protects business owners",
        highlightPosition: "end",
      },
    ],
    rectangleImage: "/rectangle-9.svg",
  },
  {
    title: "TAX PARADISE (LEGALLY)",
    items: [
      {
        highlight: "0%",
        text: "0% Corporate Tax on offshore profits",
        highlightPosition: "start",
      },
      {
        highlight: "0%",
        text: "0% Sales Tax",
        highlightPosition: "start",
      },
      {
        highlight: "0%",
        text: "0% VAT",
        highlightPosition: "start",
      },
      {
        highlight: "0%",
        text: "0% GST",
        highlightPosition: "start",
      },
      {
        highlight: "Only pay tax",
        text: "Only pay tax when you bring money home",
        highlightPosition: "start",
      },
    ],
    rectangleImage: "/rectangle-5.svg",
  },
  {
    title: "SPEED + STABILITY",
    items: [
      {
        highlight: "3-4 days",
        text: "Company ready in 3-4 days",
        highlightPosition: "end",
      },
      {
        highlight: "7-10 days total",
        text: "Banking in 7-10 days total",
        highlightPosition: "end",
      },
      {
        highlight: "Process millions",
        text: "Process millions without holds",
        highlightPosition: "start",
      },
      {
        highlight: "Unlimited",
        text: "Unlimited account reactivations through our network",
        highlightPosition: "start",
      },
    ],
    rectangleImage: "/rectangle-7.svg",
  },
];

const renderTextWithHighlight = (
  text: string,
  highlight: string,
  position: string,
) => {
  if (position === "start") {
    return (
      <>
        <span className="text-[#ffffff]">{highlight}</span>
        <span className="text-zinc-400">{text.replace(highlight, "")}</span>
      </>
    );
  } else if (position === "end") {
    const parts = text.split(highlight);
    return (
      <>
        <span className="text-zinc-400">{parts[0]}</span>
        <span className="text-[#ffffff]">{highlight}</span>
      </>
    );
  } else {
    const beforeHighlight = text.substring(0, text.indexOf(highlight));
    const afterHighlight = text.substring(
      text.indexOf(highlight) + highlight.length,
    );
    return (
      <>
        <span className="text-zinc-400">{beforeHighlight}</span>
        <span className="text-[#ffffff]">{highlight}</span>
        <span className="text-zinc-400">{afterHighlight}</span>
      </>
    );
  }
};

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-[71px]">
      <div className="absolute top-0 right-0 w-[455px] h-[455px] bg-[#6d05fe33] rounded-full blur-[118px]" />

      <div className="container max-w-[1241px] mx-auto px-4">
        <div className="flex flex-col items-center gap-14">
          <header className="flex flex-col items-center gap-5">
            <Badge
              variant="outline"
              className="h-auto px-[15px] py-[5px] bg-[#ffffff01] border-[#4c2f8c] rounded-[32px] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] relative overflow-hidden"
            >
              <span className="relative z-10 font-['Inter'] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
                Why Hong Kong?
              </span>
              <img
                className="absolute top-0 left-0 w-36 h-8"
                alt="Pseudo mask group"
                src="/pseudo-mask-group.svg"
              />
            </Badge>

           <h2 className="text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[56px] lg:leading-[61.6px] font-normal text-center tracking-[0] font-['Inter'] text-transparent bg-clip-text whitespace-normal sm:whitespace-nowrap bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
  Why Hong Kong? Why Now?
</h2>

          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[25px] w-full">
            {cardsData.map((card, index) => (
              <Card
                key={index}
                className="bg-[#1d1c20] rounded-[31.19px] overflow-hidden  border-0 relative h-[460px]"
              >
                <CardContent className="p-[22px] flex flex-col gap-8 relative z-10">
                  <h3 className="[font-family:'Inter',Helvetica] font-medium text-white text-[28.6px] tracking-[0] leading-[35.1px]">
                    {card.title}
                  </h3>

                  <ul className="flex flex-col gap-5">
                    {card.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <img
                          className="  w-7 h-7"
                          alt="bluetick"
                          src="/blueVector.png"
                        />
                        <p className="[font-family:'Inter',Helvetica] font-medium text-lg tracking-[0] leading-6">
                          {renderTextWithHighlight(
                            item.text,
                            item.highlight,
                            item.highlightPosition,
                          )}
                        </p>
                      </li>
                    ))}
                  </ul>
                </CardContent>


              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
