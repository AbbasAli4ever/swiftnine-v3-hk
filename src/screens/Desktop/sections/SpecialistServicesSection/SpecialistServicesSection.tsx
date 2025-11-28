import React from "react";
import { Alert, AlertDescription } from "../../../../components/ui/alert";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    icon: "/container-5.svg",
    title: "5+ Years PSP Expertise",
    description:
      "Specialized in Hong Kong payment service provider setups for international entrepreneurs",
  },
  {
    icon: "/container-2.svg",
    title: "Hong Kong Business Formation Expert",
    description:
      "Helped setup 2500+ Hong Kong entities and navigate complex payment compliance requirements",
  },
  {
    icon: "/container-4.svg",
    title: "Global Network Access",
    description:
      "Connected with top PSP providers, compliance experts, and fintech professionals worldwide",
  },
];

const stats = [
  {
    value: "5000+",
    label: "PSPs Approved",
  },
  {
    value: "2500+",
    label: "HK Companies created",
  },
];

const benefits = [
  "Full support until PSP is active",
  "HK Company + Bank formation",
  "Personal guidance & insider strategies",
];

export const SpecialistServicesSection = (): JSX.Element => {
  return (
    <section className="flex w-full items-start justify-center gap-[106px] px-[101px] py-0 relative">
      <div className="inline-flex flex-col items-start gap-[57px] relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-start gap-5 relative flex-[0_0_auto]">
          <h2 className="relative w-fit mt-[-1.00px] bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text text-transparent[-webkit-text-fill-color:transparent] [text-fill-color:transparent]  [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] tracking-[0.56px] leading-[67.2px] whitespace-nowrap">
            <span className="font-bold bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text  [text-fill-color:transparent] tracking-[0.31px]">
              Meet Your
            </span>
            <span className="text-black tracking-[0.31px]">&nbsp;</span>
            <span className="[font-family:'Jomolhari',Helvetica] text-black tracking-[0.31px]">
              PSP Specialist
            </span>
          </h2>

          <p className="relative w-[622px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#cad5e2] text-xl tracking-[0] leading-[29.2px]">
            Max is the founder of Prime Circle Banking, specializing in helping
            entrepreneurs access reliable Hong Kong payment service providers
            since 2019.
          </p>
        </div>

        <div className="flex flex-col w-[664px] items-start gap-[50px] relative">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 relative w-full">
              <img
                className="relative w-12 h-12 flex-shrink-0"
                alt={feature.title}
                src={feature.icon}
              />
              <div className="flex flex-col items-start gap-2 relative flex-1">
                <h3 className="relative w-full [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-6">
                  {feature.title}
                </h3>
                <p className="relative w-full [font-family:'Arial-Regular',Helvetica] font-normal text-[#cad5e2] text-base tracking-[0] leading-[22.8px]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="flex flex-col w-[448px] items-start gap-6 pt-[33px] pb-px px-[33px] relative bg-[#17161a] rounded-3xl shadow-[0px_25px_50px_-12px_#00000040] border-0">
        <CardContent className="p-0 w-full">
          <div className="relative w-full h-[164px]">
            <div className="flex w-[158px] h-7 items-start absolute top-28 left-28">
              <div className="relative flex-1 mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-xl text-center tracking-[0] leading-7">
                Swiftnine
              </div>
            </div>
            <img
              className="absolute top-px left-[145px] w-[98px] h-[98px]"
              alt="Swiftnine"
              src="/container-11.svg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mt-[57px]">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-1 px-0 py-[3px] bg-[#212124] rounded-[10px]"
              >
                <div className="flex h-8 items-start w-full">
                  <div className="relative flex-1 mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-2xl text-center tracking-[0] leading-8">
                    {stat.value}
                  </div>
                </div>
                <div className="flex h-4 items-start w-full">
                  <div className="relative flex-1 mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#70707b] text-xs text-center tracking-[0] leading-4">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Card className="relative w-full mt-6 bg-[#212124] rounded-2xl border border-solid border-[#31415780]">
            <CardContent className="p-0">
              <div className="flex justify-center pt-[25px]">
                <Badge className="h-7 px-4 py-1.5 bg-[#3a383e] rounded-[33554400px] border-0">
                  <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0.30px] leading-4">
                    MONEY BACK GUARANTEE
                  </span>
                </Badge>
              </div>

              <div className="flex justify-center mt-[19px]">
                <div className="w-[134px] h-12 bg-[linear-gradient(138deg,rgba(151,103,228,1)_0%,rgba(109,5,254,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Arial-Bold',Helvetica] font-normal text-transparent text-5xl text-center tracking-[0] leading-[48px] whitespace-nowrap">
                  <span className="font-bold text-black">€</span>
                  <span className="[font-family:'Arial-Regular',Helvetica] text-black">
                    3000
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 px-[25px] mt-[12px]">
                <h3 className="relative w-full [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-lg text-center tracking-[0] leading-7">
                  Complete Hong Kong PSP Setup
                </h3>
                <p className="relative w-full [font-family:'Arial-Regular',Helvetica] font-normal text-[#70707b] text-sm text-center tracking-[0] leading-5">
                  We ensure your complete payment processor
                  <br />
                  setup is ready to go
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 px-[25px] mt-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex h-5 items-center gap-2 w-full"
                  >
                    <img
                      className="relative w-4 h-4 flex-shrink-0"
                      alt="Check"
                      src="/icon.svg"
                    />
                    <div className="flex items-start">
                      <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#cad5e2] text-sm tracking-[0] leading-5">
                        {benefit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Alert className="mt-6 bg-[#82181a4c] rounded-[14px] border border-solid border-[#9e071180] p-[13px]">
                <AlertDescription className="flex items-start gap-2">
                  <img
                    className="w-4 h-4 flex-shrink-0 mt-0.5"
                    alt="Warning"
                    src="/icon-1.svg"
                  />
                  <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#ffa1a2] text-xs tracking-[0] leading-4">
                    Please ensure you have{" "}
                    <span className="[font-family:'Arial-Bold',Helvetica] font-bold">
                      €3
                    </span>
                    000 ready before reaching out
                  </span>
                </AlertDescription>
              </Alert>

              <div className="relative px-[25px] mt-[21px]">
                <Button className="w-full h-[50px] rounded-[96.88px] shadow-[0px_0.97px_1.94px_#0d0d120f] bg-[linear-gradient(0deg,rgba(109,5,254,1)_0%,rgba(109,5,254,1)_100%)] hover:bg-[linear-gradient(0deg,rgba(109,5,254,0.9)_0%,rgba(109,5,254,0.9)_100%)] border-0 relative overflow-hidden">
                  <div className="absolute top-[37px] left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
                  <span className="[font-family:'Figtree',Helvetica] font-semibold text-[#ffffff] text-lg tracking-[-0.36px] leading-7 relative whitespace-nowrap">
                    Start Your Hong Kong PSP Setup
                  </span>
                </Button>
              </div>

              <div className="flex justify-center px-[25px] mt-4 pb-[25px]">
                <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#70707b] text-xs text-center tracking-[0] leading-4">
                  For global entrepreneurs
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col items-start gap-4 w-full mt-6">
            <div className="flex items-start w-full">
              <span className="relative flex-1 mt-[-1.00px] [font-family:'Arial-Regular',Helvetica] font-normal text-[#ffffff] text-sm text-center tracking-[0] leading-5">
                Discover our mutual connections:
              </span>
            </div>

            <Button
              variant="outline"
              className="w-full h-[46px] bg-[#212124] rounded-[14px] border border-solid border-[#31415780] hover:bg-[#212124] hover:border-[#31415780]"
            >
              <img className="w-4 h-4" alt="Instagram" src="/icon-3.svg" />
              <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-[#9143ff] text-sm text-center tracking-[0] leading-5 ml-2">
                Instagram
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
