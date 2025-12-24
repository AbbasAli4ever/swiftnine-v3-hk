import React from "react";
import { Alert, AlertDescription } from "../../../../components/ui/alert";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import Image from "next/image";

const pricingPlans = [
  {
    title: "Starter Shield",
    subtitle: "Perfect for testing new markets",
    badge: "HK Company + Airwallex Only",
    features: ["Full company registration", "Airwallex banking account"],
    investment: {
      own: "€1,800",
      nominee: "€2,200",
    },
    buttonText: "Get Started in 7 Days",
    buttonVariant: "secondary" as const,
    highlighted: false,
  },
  {
    title: "Fortress Package",
    subtitle: "Complete protection for serious sellers",
    badge: "Everything You Need to Scale",
    features: [
      "HK Company Registration",
      "PayPal with VIP Support\n(6% dispute tolerance)",
      "Airwallex Account ",
      "Payoneer VIP Account and\n5+ more banks",
      "Access to 9+ PayPal Reps",
      "Unlimited PayPal Reactivations",
    ],
    investment: {
      own: "€3,000",
      nominee: "€3,500",
    },
    buttonText: "87% of Clients Choose This",
    buttonVariant: "default" as const,
    highlighted: true,
  },
  {
    title: "Titanium Protection",
    subtitle: "Maximum security for high-volume sellers",
    badge: "The Ultimate Safety Net",
    features: [
      "Everything in Fortress Package PLUS",
      "OceanPayments Integration\n(2.5% dispute tolerance)",
      "FREE Legal Letter for Money Holds",
      "Priority Support Queue",
      "Dedicated Account Manager",
    ],
    investment: {
      own: "€4,000",
      nominee: "€4,500",
    },
    buttonText: "For Sellers Doing €50K+/Month",
    buttonVariant: "secondary" as const,
    highlighted: false,
  },
];

export const PricingPlansSection = () => {
  return (
    <section className="flex flex-col items-center gap-8 sm:gap-12 md:gap-16 lg:gap-[63px] py-8 sm:py-12 md:py-16 lg:py-20 w-full px-4 sm:px-6 md:px-8">
      <header className="flex flex-col justify-center gap-4 sm:gap-5 md:gap-[19.38px] items-center w-full">
        <h2 className="font-bold text-[26px] leading-[34px] sm:text-[40px] md:text-[48px] lg:text-[56px]  text-center tracking-tight font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)] px-2">
          Choose Your{" "}
          <span className="[font-family:'Inter',Helvetica] ">Armor Level</span>
        </h2>
        <p className="max-w-[658px] px-2 text-[#6f6f6f] text-sm sm:text-base md:text-lg text-center leading-relaxed">
          Choose a plan that suits your needs and budget. Each plan is designed
          to offer maximum value and flexibility.
        </p>

        <Alert className="flex items-center gap-2 px-3 sm:px-4 py-2  w-auto bg-[#d0323230] rounded-[48px] border border-solid border-[#d03232]">
          <Image
            className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
            alt="Frame"
            src="/frame-13.svg"
            width={24}
            height={24}
          />
          <AlertDescription className="font-['Open_Sans'] text-[#d03232] text-xs sm:text-sm md:text-base text-center leading-tight sm:leading-normal">
            Prices Increase December 15 • Lock in current pricing before
            December 15
          </AlertDescription>
        </Alert>
      </header>

      <div className="relative flex flex-col lg:flex-row items-stretch justify-center gap-6 sm:gap-8 md:gap-[24px] lg:gap-[38.75px] w-full max-w-[1280px]">
        {pricingPlans.map((plan, index) => (
          <div className="w-full lg:w-[388px] flex justify-center" key={index}>
            <Card
              className={`flex flex-col w-full ${
                plan.highlighted
                  ? "h-auto lg:h-[862px] border border-solid border-[#6c04fd99]"
                  : "h-auto lg:h-[780px] border-none"
              } gap-4 sm:gap-5 md:gap-[23.25px] px-4 sm:px-5 md:px-[23.25px] py-6 sm:py-7 md:py-8 bg-[#1d1c20] rounded-2xl sm:rounded-3xl md:rounded-[29.06px] overflow-visible relative`}
            >
              {/* Show Badge only if this is the Fortress Package */}
              {plan.highlighted && (
                <Badge className="absolute top-[-16px] sm:top-[-20px] left-1/2 transform -translate-x-1/2 inline-flex items-center justify-center gap-2.5 px-3 sm:px-4 py-1 sm:py-1.5 h-auto rounded-[130px] shadow-[0px_4px_24px_#00000040] bg-[linear-gradient(70deg,rgba(255,255,255,1)_0%,rgba(109,5,254,1)_100%)] border-0 z-100">
                  <span className="[font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-sm sm:text-base text-center tracking-[0] leading-[20px] sm:leading-[24.8px] whitespace-nowrap">
                    MOST POPULAR
                  </span>
                </Badge>
              )}
              <CardContent className="flex flex-col justify-between w-full h-full p-0">
                {/* Top Content */}
                <div className="flex flex-col gap-12 sm:gap-16 md:gap-[82px] w-full flex-grow">
                  <div className="flex flex-col gap-4 sm:gap-5 md:gap-[23px] w-full">
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <div className="flex flex-col gap-1">
                        <h3 className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[24px] sm:text-[28px] md:text-[32.9px] text-center tracking-[0] leading-[30px] sm:leading-[35px] md:leading-[39.5px]">
                          {plan.title}
                        </h3>
                        <p className="[font-family:'Inter',Helvetica] font-normal text-[#dddddd] text-sm sm:text-base md:text-lg text-center tracking-[0] leading-[20px] sm:leading-[24px] md:leading-[27.9px]">
                          {plan.subtitle}
                        </p>
                      </div>
                      <p className="[font-family:'Inter',Helvetica] font-normal text-[#6c04fd] text-base sm:text-lg md:text-[19.4px] text-center tracking-[0] leading-[24px] sm:leading-[28px] md:leading-[30.0px]">
                        {plan.badge}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 sm:gap-5 md:gap-[23px] w-full">
                      <div className="flex gap-2 sm:gap-[10.25px] w-full items-center">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#cfcfcf] text-sm sm:text-base md:text-[17.4px] tracking-[0] leading-[20px] sm:leading-[24.4px] whitespace-nowrap">
                          What&apos;s Included
                        </span>
                        <Image
                          className="flex-1 h-px max-w-[191.78px]"
                          alt="Line"
                          src="/line-17.svg"
                          width={192}
                          height={1}
                        />
                      </div>

                      <ul className="flex flex-col gap-3 sm:gap-4 md:gap-[15.5px] w-full">
                        {plan.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="inline-flex items-start gap-2 sm:gap-3 md:gap-[11.62px]"
                          >
                            <div className="w-5 h-5 sm:w-[23.25px] sm:h-[23.25px] bg-[url(/check.svg)] bg-[100%_100%] flex-shrink-0 mt-0.5" />
                            <span
                              className={`[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-sm sm:text-base md:text-[17.4px] tracking-[0] leading-[20px] sm:leading-[22px] md:leading-[24.4px] ${
                                feature.includes("\n") ? "" : ""
                              }`}
                            >
                              {feature.split("\n").map((line, lineIndex) => (
                                <React.Fragment key={lineIndex}>
                                  {line}
                                  {lineIndex <
                                    feature.split("\n").length - 1 && <br />}
                                </React.Fragment>
                              ))}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Bottom - Investment & Button */}
                <div className="flex flex-col w-full gap-3 sm:gap-4 mt-4 sm:mt-5">
                  <div className="flex flex-col gap-3 sm:gap-4 p-3 sm:p-4 w-full bg-[#ffffff12] rounded-xl sm:rounded-2xl overflow-hidden relative">
                    <div className="flex gap-3 sm:gap-[23.25px] w-full">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-white text-sm sm:text-base md:text-[17.4px]">
                        Your Investment:
                      </span>
                    </div>

                    <div className="flex flex-col justify-start gap-1 sm:gap-[6px]">
                      <span className="text-white text-lg sm:text-xl md:text-[24px] font-medium">
                        Own Name:{" "}
                        <span className="text-[#b583fe]">
                          {plan.investment?.own}
                        </span>
                      </span>
                      <span className="text-white text-lg sm:text-xl md:text-[24px] font-medium">
                        With Nominee:{" "}
                        <span className="text-[#b583fe]">
                          {plan.investment?.nominee}
                        </span>
                      </span>
                    </div>

                    {plan.highlighted && (
                      <div className="hidden sm:block absolute top-16 left-[calc(50%-132px)] w-[264px] h-[264px] bg-[#863cff] rounded-full blur-[62px] pointer-events-none" />
                    )}
                  </div>

                  <Button
                    variant={plan.buttonVariant}
                    onClick={() => {
                      // ✅ Google Analytics event (if gtag is available)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).gtag
                      ) {
                        (window as any).gtag("event", "contact_button_click", {
                          event_category: "engagement",
                          event_label: "Claim HK Company",
                        });
                      }

                      // ✅ Meta Pixel tracking (optional — if you use Facebook Pixel)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).fbq
                      ) {
                        (window as any).fbq("track", "Contact");
                      }

                      // ✅ Open WhatsApp link in a new tab
                      window.open(
                        "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
                        "_blank"
                      );
                    }}
                    className={`w-full h-auto px-4 sm:px-5 md:px-[23.25px] py-2 sm:py-2.5 md:py-[7.75px] rounded-full sm:rounded-[96.88px] ${
                      plan.highlighted
                        ? "overflow-hidden shadow-[0px_0.97px_1.94px_#0d0d120f] bg-[linear-gradient(0deg,rgba(109,5,254,1)_0%,rgba(109,5,254,1)_100%)] relative"
                        : "bg-[#ffffff] shadow-shadow-xsmall"
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="hidden sm:block absolute top-[37px] left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px] pointer-events-none" />
                    )}
                    <span
                      className={`[font-family:'Inter',Helvetica] font-normal text-xs sm:text-sm md:text-[15.5px] text-center tracking-[0] leading-[18px] sm:leading-[20px] md:leading-[24.0px] ${
                        plan.highlighted
                          ? "text-[#ffffff] relative z-10"
                          : "text-black"
                      }`}
                    >
                      {plan.buttonText}
                    </span>
                  </Button>
                </div>
              </CardContent>

              {/* {plan.highlighted && (
                <img
                  className="absolute top-[-502px] left-[-186px] w-[1134px] h-[993px] pointer-events-none"
                  alt="Rectangle"
                  src="/rectangle-6.svg"
                />
              )} */}
            </Card>
          </div>
        ))}
      </div>

      <Alert className="flex flex-col container gap-2 p-[25px] max-w-[1400px] w-full bg-[#9767e41a] rounded-2xl border border-solid border-[#9767e433]">
        <AlertDescription className="flex items-center leading-normal  justify-center w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-3xl sm:text-4xl text-center tracking-[0] ">
          🎁 BONUS: Order Today, Save €200
        </AlertDescription>
        <AlertDescription className="flex items-center justify-center w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-lg sm:text-xl text-center tracking-[0] leading-6">
          Limited to next 10 signups
        </AlertDescription>
      </Alert>
    </section>
  );
};
