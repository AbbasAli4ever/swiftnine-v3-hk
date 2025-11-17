import React from "react";
import { Alert, AlertDescription } from "../../../../components/ui/alert";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const pricingPlans = [
  {
    title: "Starter Shield",
    subtitle: "Perfect for testing new markets",
    badge: "HK Company + Airwallex Only",
    features: [
      "Full company registration",
      "Airwallex business account",
      "Basic payment processing",
    ],
    investment: {
      own: "€2,000",
      nominee: "€2,400",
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
      "Airwallex Account + Payments",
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

const PricingPlansSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-[2px] lg:gap-[63px] py-3 lg:py-1 w-full">
      <header className="flex flex-col justify-center gap-[19.38px] items-center">
        <h2 className=" text-5xl sm:text-4xl lg:text-[56px] leading-[1.2] font-normal text-center tracking-tight font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)] px-4">
          Choose Your Armor Level
        </h2>

        <p className="max-w-[658px] px-4   text-[#6f6f6f] text-lg sm:text-lg text-center leading-relaxed">
          Choose a plan that suits your needs and budget. Each plan is designed
          to offer maximum value and flexibility.
        </p>

        <Alert className="inline-flex items-center gap-2 px-3 py-2 mx-4 sm:mx-0 mb-3 bg-[#d0323230] rounded-[48px] border border-solid border-[#d03232]">
          <img
            className="w-7 h-7 sm:w-6 sm:h-6"
            alt="Frame"
            src="/frame-13.svg"
          />
          <AlertDescription className="font-['Open_Sans'] ml-3 text-[#d03232] text-[16px] sm:text-base text-left lg:text-center ">
            Prices Increase November 1st • Lock in current pricing before
            October 31st
          </AlertDescription>
        </Alert>
      </header>

      <div className="relative flex flex-col md:flex-row sm:flex-col items-center justify-center gap-[24px] sm:gap-[38.75px] mx-2">
        {pricingPlans.map((plan, index) => (
          <div
            className="w-full sm:w-[calc(50%_-_19.375px)] lg:w-[388px] flex justify-center mb-10 px-2ß sm:px-0 "
            key={index}
          >
            <Card
              className={`flex flex-col  ${
                plan.highlighted
                  ? "h-auto lg:h-[862px] border border-solid border-[#6c04fd99]"
                  : "h-auto lg:h-[780px] border-none"
              } gap-[23.25px] px-[23.25px] py-8 bg-[#1d1c20] rounded-[29.06px] overflow-visible relative`}
            >
              {/* Show Badge only if this is the Fortress Package */}
              {plan.highlighted && (
                <Badge className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 inline-flex items-center justify-center gap-2.5 px-4 py-1.5 h-auto rounded-[130px] shadow-[0px_4px_24px_#00000040] bg-[linear-gradient(70deg,rgba(255,255,255,1)_0%,rgba(109,5,254,1)_100%)] border-0 z-100">
                  <span className="mt-[-1.00px] [font-family:'Figtree',Helvetica] font-medium text-[#ffffff] text-base text-center tracking-[0] leading-[24.8px] whitespace-nowrap">
                    MOST POPULAR
                  </span>
                </Badge>
              )}
              <CardContent className="flex flex-col justify-between w-full h-full p-0">
                {/* Top Content */}
                <div className="flex flex-col gap-[82px] w-full flex-grow">
                  <div className="flex flex-col gap-[23px] w-full">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <h3 className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[32.9px] text-center tracking-[0] leading-[39.5px] whitespace-nowrap">
                          {plan.title}
                        </h3>
                        <p className="[font-family:'Figtree',Helvetica] font-normal text-[#dddddd] text-lg text-center tracking-[0] leading-[27.9px] whitespace-nowrap">
                          {plan.subtitle}
                        </p>
                      </div>
                      <p className="[font-family:'Figtree',Helvetica] font-normal text-[#6c04fd] text-[19.4px] text-center tracking-[0] leading-[30.0px] whitespace-nowrap">
                        {plan.badge}
                      </p>
                    </div>

                    <div className="flex flex-col gap-[23px] w-full ">
                      <div className="flex  gap-[10.25px] w-full items-center">
                        <span className="mt-[-0.97px] [font-family:'Figtree',Helvetica] font-normal text-[#cfcfcf] text-[17.4px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                          What&apos;s Included
                        </span>
                        <img
                          className="w-[191.78px] h-px"
                          alt="Line"
                          src="/line-17.svg"
                        />
                      </div>

                      <ul className="flex flex-col gap-[15.5px] w-full">
                        {plan.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="inline-flex items-center gap-[11.62px]"
                          >
                            <div className="w-[23.25px] h-[23.25px] bg-[url(/check.svg)] bg-[100%_100%] flex-shrink-0" />
                            <span
                              className={`mt-[-0.97px] [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[17.4px] tracking-[0] leading-[24.4px] ${
                                feature.includes("\n")
                                  ? ""
                                  : "text-center whitespace-nowrap"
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
                <div className="flex flex-col w-full gap-4 mt-5">
                  {/* <div className="flex flex-col gap-4 p-4 w-full bg-[#ffffff12] rounded-2xl overflow-hidden relative">
                  <div className="flex gap-[23.25px] w-full">
                    <span className="[font-family:'Figtree',Helvetica] font-normal text-white text-[17.4px]">
                      Your Investment:
                    </span>
                  </div>

                  <div className="flex flex-col justify-start gap-[6px]">
                    <span className="text-white text-[24px] font-medium">
                      Own Name: <span className="text-[#b583fe]">{plan.investment?.own}</span>
                    </span>
                    <span className="text-white text-[24px] font-medium">
                      With Nominee: <span className="text-[#b583fe]">{plan.investment?.nominee}</span>
                    </span>
                  </div>

                  {plan.highlighted && (
                    <div className="absolute top-16 left-[calc(50%-132px)] w-[264px] h-[264px] bg-[#863cff] rounded-full blur-[62px] pointer-events-none" />
                  )}
                </div> */}

                  <Button
                    variant={plan.buttonVariant}
                      onClick={() => {
            // ✅ Google Analytics event (if gtag is available)
            if (typeof window !== "undefined" && (window as any).gtag) {
              (window as any).gtag("event", "contact_button_click", {
                event_category: "engagement",
                event_label: "Claim HK Company",
              });
            }

            // ✅ Meta Pixel tracking (optional — if you use Facebook Pixel)
            if (typeof window !== "undefined" && (window as any).fbq) {
              (window as any).fbq("track", "Contact");
            }

            // ✅ Open WhatsApp link in a new tab
            window.open(
              "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
              "_blank"
            );
          }}
                    className={`w-full h-auto px-[23.25px] py-[7.75px] rounded-[96.88px] ${
                      plan.highlighted
                        ? "overflow-hidden shadow-[0px_0.97px_1.94px_#0d0d120f] bg-[linear-gradient(0deg,rgba(109,5,254,1)_0%,rgba(109,5,254,1)_100%)] relative"
                        : "bg-[#ffffff] shadow-shadow-xsmall"
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="absolute top-[37px] left-1 w-[326px] h-20 rounded-[163px/40px] bg-[#d9d9d9] blur-[27px] pointer-events-none" />
                    )}
                    <span
                      className={`[font-family:'Inter',Helvetica] font-normal text-[15.5px] text-center tracking-[0] leading-[24.0px] whitespace-nowrap ${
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

              {plan.highlighted && (
                <img
                  className="absolute top-[-502px] left-[-186px] w-[1134px] h-[993px] pointer-events-none"
                  alt="Rectangle"
                  src="/rectangle-6.svg"
                />
              )}
            </Card>
          </div>
        ))}
      </div>

      <Alert className="flex flex-col container gap-2 p-[25px] w-full bg-[#9767e41a] rounded-2xl border border-solid border-[#9767e433]">
        <AlertDescription className="flex items-center leading-normal  justify-center w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-3xl sm:text-4xl text-center tracking-[0] ">
          🎁 BONUS: Order Today, Save €200
        </AlertDescription>
        <AlertDescription className="flex items-center justify-center w-full mt-[-1.00px] [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-lg sm:text-xl text-center tracking-[0] leading-6">
          Limited to next 10 signups
        </AlertDescription>
      </Alert>
    </section>
  );
};
export default PricingPlansSection