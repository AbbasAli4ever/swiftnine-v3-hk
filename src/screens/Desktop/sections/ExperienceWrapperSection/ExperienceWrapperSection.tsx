import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    icon: "/image-4.png",
    ellipse: "/ellipse-207-3.svg",
    title: "Hong Kong Company",
    description: "Registration in 3-4 days",
    rectangle: "/rectangle-22.svg",
  },
  {
    icon: "/image-3.png",
    ellipse: "/ellipse-207-2.svg",
    title: "PayPal Business",
    description: "6% dispute tolerance (vs 1% elsewhere)",
    rectangle: "/rectangle-18.svg",
  },
  {
    icon: "/image-5.png",
    ellipse: "/ellipse-207-1.svg",
    title: "Airwallex Account",
    description: "Multi-currency payment\nprocessing",
    rectangle: "/rectangle-3.svg",
  },
  {
    icon: "/image-6.png",
    ellipse: "/ellipse-207.svg",
    title: "Payoneer VIP",
    description: "Instant global transfers",
    rectangle: "/rectangle-1.svg",
  },
  {
    icon: "/group-691314572.png",
    ellipse: null,
    title: "9+ PayPal Reps",
    description: "Dedicated support on standby",
    rectangle: "/rectangle-4.svg",
  },
  {
    icon: "/group-691314572-1.png",
    ellipse: null,
    title: "24/7 Support",
    description: "WhatsApp for emergencies",
    rectangle: "/rectangle-2.svg",
  },
];

export const ExperienceWrapperSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-20">
      <img
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover"
        alt="Background"
        src="/rectangle-24.svg"
      />

      <div className="relative w-full">
        <div className="absolute top-0 right-0 w-[455px] h-[455px] bg-[#9345ff33] rounded-full blur-[118px]" />

        <div className="relative flex flex-col items-center gap-14 max-w-[1241px] mx-auto px-4">
          <header className="inline-flex flex-col items-center gap-5">
            <Badge
              variant="outline"
              className="h-auto px-[15px] py-1.5 bg-[#ffffff01] border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] rounded-[32px] relative overflow-hidden"
            >
              <span className="relative z-10 [font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
                Introducing
              </span>
              <img
                className="absolute top-0 left-0 w-[106px] h-8"
                alt="Badge decoration"
                src="/pseudo-mask-group-9.svg"
              />
            </Badge>

            <h2 className="text-[56px] leading-[61.6px] font-normal text-center tracking-[0] font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
              The SwiftNine
              <br />
              HK Fortress Package
            </h2>

          </header>

          <div className="flex flex-col gap-[25px] w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">

              {features.slice(0, 3).map((feature, index) => (
                <Card
                  key={index}
                  className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[75.37px] h-[290px]"
                >
                  <CardContent className="relative flex flex-col items-center gap-10 p-[11px] h-full text-center lg:items-start lg:text-left lg:justify-center">

                    <div className="relative w-[103.86px] h-[103.86px] flex justify-center items-center lg:items-start">
                      {feature.ellipse ? (
                        <>
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex w-[254px] h-[104px] justify-center">
                            <img
                              className="mt-[-34.1px] w-[175.51px] h-[202.98px]"
                              alt="Gradient background"
                              src={feature.ellipse}
                            />
                          </div>
                          <img
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] rounded-[30px] object-cover"
                            alt={feature.title}
                            src={feature.icon}
                          />
                        </>
                      ) : (
                        <img
                          className="relative w-[175.51px] h-[202.98px] mt-[-34.08px] ml-[-22.09px]"
                          alt={feature.title}
                          src={feature.icon}
                        />
                      )}
                    </div>


                    <div className="inline-flex flex-col items-center gap-3 lg:items-start pl-4">

                      <h3 className="w-[345.66px] [font-family:'Inter',Helvetica] font-medium text-white text-[28.6px] tracking-[0] leading-[35.1px]">
                        {feature.title}
                      </h3>
                      <p className="w-[345.66px] opacity-70 [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-md tracking-[0] leading-6 whitespace-pre-line">
                        {feature.description}
                      </p>
                    </div>

                    <img
                      className="absolute top-[168px] left-[-435px] w-[1125px] h-[555px] pointer-events-none"
                      alt="Decorative background"
                      src={feature.rectangle}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">

              {features.slice(3, 6).map((feature, index) => (
                <Card
                  key={index + 3}
                  className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[75.37px] h-[290px]"
                >
                  <CardContent className="relative flex flex-col items-center  gap-10 p-[11px] h-full text-center lg:items-start lg:text-left lg:justify-center">

                    {/* Image wrapper */}
                    <div className="relative w-[170.86px] h-[100.86px] flex justify-center items-center lg:items-start">
                      {feature.ellipse ? (
                        <>
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex w-[254px] h-[104px] justify-center">
                            <img
                              className="mt-[-34.1px] w-[175.51px] h-[202.98px]"
                              alt="Gradient background"
                              src={feature.ellipse}
                            />
                          </div>
                          <img
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] rounded-[30px] object-cover"
                            alt={feature.title}
                            src={feature.icon}
                          />
                        </>
                      ) : (
                      <img
  className="mt-9 sm:mt-0 lg:mt-0 relative w-[170px] h-[130px] rounded-[30px] object-cover"
  alt={feature.title}
  src={feature.icon}
/>

                      )}
                    </div>

                    {/* Text content */}
                    <div className="inline-flex flex-col items-center gap-3 lg:items-start pl-4">
                      <h3 className="w-[345.66px] [font-family:'Inter',Helvetica] font-medium text-white text-[28.6px] tracking-[0] leading-[35.1px]">
                        {feature.title}
                      </h3>
                      <p className="w-[345.66px] opacity-70 [font-family:'Inter',Helvetica] text-[#ffffff] text-md tracking-[0] leading-6 whitespace-pre-line">
                        {feature.description}
                      </p>
                    </div>

                    {/* Background image */}
                    <img
                      className="absolute top-[164px] left-[-433px] w-[1123px] h-[542px] pointer-events-none"
                      alt="Decorative background"
                      src={feature.rectangle}
                    />
                  </CardContent>
                </Card>

              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
