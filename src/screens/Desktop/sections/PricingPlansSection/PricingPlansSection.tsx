import { CheckIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const pricingPlans = [
  {
    name: "Starter Shield",
    description: "Perfect for testing new markets",
    subtitle: "HK Company + Airwallex Only",
    features: [
      "Full company registration",
      "Airwallex business account",
      "Basic payment processing",
    ],
    buttonText: "Get Started in 7 Days",
    buttonVariant: "secondary" as const,
    height: "h-[780px]",
    border: false,
  },
  {
    name: "Fortress Package",
    description: "Complete protection for serious sellers",
    subtitle: "Everything You Need to Scale",
    features: [
      "HK Company Registration",
      {
        text: "PayPal with VIP Support\n(6% dispute tolerance)",
        multiline: true,
      },
      "Airwallex Account + Payments",
      { text: "Payoneer VIP Account and\n5+ more banks", multiline: true },
      "Access to 9+ PayPal Reps",
      "24/7 Nominee WhatsApp Access",
      "Unlimited PayPal Reactivations",
    ],
    buttonText: "87% of Clients Choose This",
    buttonVariant: "primary" as const,
    height: "h-[862px]",
    border: true,
    popular: true,
  },
  {
    name: "Titanium Protection",
    description: "Maximum security for high-volume sellers",
    subtitle: "The Ultimate Safety Net",
    features: [
      "Everything in Fortress Package PLUS",
      {
        text: "OceanPayments Integration\n(2.5% dispute tolerance)",
        multiline: true,
      },
      "FREE Legal Letter for Money Holds",
      "Priority Support Queue",
      "Dedicated Account Manager",
    ],
    buttonText: "For Sellers Doing €100K+/Month",
    buttonVariant: "secondary" as const,
    height: "h-[753px]",
    border: false,
  },
]; 

export const PricingPlansSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center w-full gap-16 px-4 py-0">
      <header className="flex flex-col items-center justify-center gap-[19.38px]">
        <h2 className="w-full max-w-[788px]  bg-gradient-to-r from-[rgba(146,67,255,1)] to-[rgba(255,255,255,1)] bg-clip-text [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] text-center tracking-[0.56px] leading-[67.2px]">
          <span className=" tracking-[0.31px]">Choose Your </span>
          <span className="[font-family:'Jomolhari',Helvetica] tracking-[0.31px]">
            Armor Level
          </span>
        </h2>

        <p className="w-full max-w-[658.75px] [font-family:'Figtree',Helvetica] font-normal text-[#6f6f6f] text-xl text-center tracking-[0] leading-7">
          Choose a plan that suits your needs and budget. Each plan is designed
          to offer maximum value and flexibility
        </p>

        <Badge className="px-3 py-1.5 bg-[#d0323230] border-[#d03232] inline-flex items-center gap-1.5 rounded-[48px] border border-solid hover:bg-[#d0323230]">
          <img className="w-6 h-6" alt="Frame" src="/frame-2.svg" />
          <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#d03232] text-base text-center tracking-[0] leading-[17.6px] whitespace-nowrap">
            Prices Increase December 1st • Lock in current pricing before
            December 1st
          </span>
        </Badge>
      </header>

      <div className="relative flex items-start justify-center gap-[38.75px] w-full">
        <div className="absolute top-[274px] left-1/2 -translate-x-1/2 w-[1372px] h-[455px] bg-[#6d05fe33] rounded-[686px/227.5px] blur-[118px] pointer-events-none" />

        {pricingPlans.map((plan, index) => (
          <Card
            key={plan.name}
            className={`flex w-[388px] ${plan.height} px-[23.25px] py-11 bg-[#1d1c20] ${
              plan.border
                ? "border border-solid border-[#6c04fd99]"
                : "border-0"
            } flex-col items-start gap-[23.25px] rounded-[29.06px] overflow-hidden relative`}
          >
            <CardContent className="flex flex-col items-start gap-[39px] w-full p-0">
              <div className="flex flex-col items-start gap-[82px] w-full">
                <div className="flex flex-col gap-[23px] w-full items-start">
                  <div className="inline-flex flex-col items-start gap-3">
                    <div className="inline-flex flex-col items-start gap-1">
                      <h3 className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[32.9px] text-center tracking-[0] leading-[39.5px] whitespace-nowrap">
                        {plan.name}
                      </h3>
                      <p className="w-fit [font-family:'Figtree',Helvetica] font-normal text-[#dddddd] text-lg text-center tracking-[0] leading-[27.9px] whitespace-nowrap">
                        {plan.description}
                      </p>
                    </div>
                    <p className="w-fit [font-family:'Figtree',Helvetica] font-normal text-[#6c04fd] text-[19.4px] text-center tracking-[0] leading-[30.0px] whitespace-nowrap">
                      {plan.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col gap-[23px] w-full items-start">
                    <div className="flex items-center gap-[23.25px] w-full">
                      <span className="w-fit mt-[-0.97px] [font-family:'Figtree',Helvetica] font-normal text-[#cfcfcf] text-[17.4px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                        What&apos;s Included
                      </span>
                      <img
                        className="w-[191.78px] h-px"
                        alt="Line"
                        src="/line-17.svg"
                      />
                    </div>

                    <ul className="flex flex-col items-start gap-[15.5px] w-full">
                      {plan.features.map((feature, featureIndex) => {
                        const isMultiline =
                          typeof feature === "object" && feature.multiline;
                        const featureText =
                          typeof feature === "string" ? feature : feature.text;

                        return (
                          <li
                            key={featureIndex}
                            className="inline-flex items-start gap-[11.62px]"
                          >
                            <CheckIcon className="w-[23.25px] h-[23.25px] text-white flex-shrink-0" />
                            <span
                              className={`w-fit mt-[-0.97px] [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[17.4px] ${
                                isMultiline
                                  ? "tracking-[0] leading-[24.4px]"
                                  : "text-center tracking-[0] leading-[24.4px] whitespace-nowrap"
                              }`}
                            >
                              {featureText.split("\n").map((line, i) => (
                                <React.Fragment key={i}>
                                  {line}
                                  {i < featureText.split("\n").length - 1 && (
                                    <br />
                                  )}
                                </React.Fragment>
                              ))}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 p-4 w-full bg-[#ffffff12] rounded-2xl overflow-hidden relative">
                <div className="flex items-center gap-[23.25px] w-full">
                  <span className="w-fit mt-[-0.97px] [font-family:'Figtree',Helvetica] font-normal text-[#cfcfcf] text-[17.4px] text-center tracking-[0] leading-[24.4px] whitespace-nowrap">
                    Your Investment:
                  </span>
                </div>
                <div className="inline-flex flex-col items-start justify-center gap-[11.62px]" />
                {plan.popular && (
                  <div className="absolute top-16 left-[calc(50%_-_372px)] w-[264px] h-[264px] bg-[#863cff] rounded-[132px] blur-[62px] pointer-events-none" />
                )}
              </div>

              <Button
                className={`flex w-[341px] h-[50.38px] items-center justify-center gap-[7.75px] px-[23.25px] py-[7.75px] rounded-[96.88px] ${
                  plan.buttonVariant === "primary"
                    ? "bg-[linear-gradient(0deg,rgba(109,5,254,1)_0%,rgba(109,5,254,1)_100%)] shadow-[0px_0.97px_1.94px_#0d0d120f] hover:bg-[linear-gradient(0deg,rgba(109,5,254,0.9)_0%,rgba(109,5,254,0.9)_100%)] relative overflow-hidden"
                    : "bg-[#ffffff] shadow-shadow-xsmall hover:bg-[#f5f5f5]"
                }`}
              >
                {plan.buttonVariant === "primary" && (
                  <div className="absolute top-[37px] left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px] pointer-events-none" />
                )}
                <span
                  className={`[font-family:'Inter',Helvetica] font-normal text-[15.5px] tracking-[0] leading-[24.0px] text-center whitespace-nowrap ${
                    plan.buttonVariant === "primary"
                      ? "text-[#ffffff]"
                      : "text-black"
                  }`}
                >
                  {plan.buttonText}
                </span>
              </Button>
            </CardContent>

            {plan.popular && (
              <img
                className="absolute top-[-502px] left-[-186px] w-[1134px] h-[993px] pointer-events-none"
                alt="Rectangle"
                src="/rectangle-4.svg"
              />
            )}
          </Card>
        ))}

        <Badge className="inline-flex items-center justify-center gap-2.5 px-4 py-1.5 absolute top-[243px] left-1/2 -translate-x-1/2 rounded-[130px] shadow-[0px_4px_24px_#00000040] bg-[linear-gradient(70deg,rgba(255,255,255,1)_0%,rgba(109,5,254,1)_100%)] hover:bg-[linear-gradient(70deg,rgba(255,255,255,1)_0%,rgba(109,5,254,1)_100%)] border-0">
          <span className="w-fit mt-[-1.00px] [font-family:'Figtree',Helvetica] font-medium text-[#ffffff] text-base text-center tracking-[0] leading-[24.8px] whitespace-nowrap">
            MOST POPULAR
          </span>
        </Badge>
      </div>

      <Card className="flex flex-col items-start gap-2 p-[25px] w-full max-w-[1400px] bg-[#9767e41a] rounded-2xl border border-solid border-[#9767e433]">
        <CardContent className="flex flex-col items-center w-full gap-2 p-0">
          <p className="flex items-center justify-center w-full mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-xl text-center tracking-[0] leading-7">
            🎁 BONUS: Order Today, Save €200
          </p>
          <p className="flex items-center justify-center w-full mt-[-1.00px] [font-family:'Figtree',Helvetica] font-normal text-zinc-400 text-[15.8px] text-center tracking-[0] leading-6">
            Limited to next 10 signups
          </p>
        </CardContent>
      </Card>
    </section>
  );
};
