import React from "react";
import Image from "next/image";
import { Card, CardContent } from "../../../../components/ui/card";

const impactData = [
  {
    value: "100+",
    title: "Countries Served",
    description: "Boosting productivity and automating workflows worldwide.",
    backgroundImage: "/rectangle-7.svg",
  },
  {
    value: "1000+",
    title: "Stores Processing",
    description: "Empowering stores to grow with seamless automation.",
    backgroundImage: "/rectangle-12.svg",
  },
  {
    value: "100M€",
    title: "Revenue Impact",
    description: "Driving $100M+ in optimized business growth.",
    backgroundImage: "/rectangle-11.svg",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="flex flex-col lg:flex-row items-start lg:items-start w-full max-w-[1400px] mx-auto justify-between gap-6 sm:gap-8 md:gap-10 lg:gap-5 pt-10 sm:pt-14 md:pt-16 lg:pt-20 pb-8 sm:pb-10 md:pb-12 lg:pb-[50px] px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[100px] rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] overflow-hidden">
      <div className="inline-flex items-center gap-2.5 px-0 py-3 relative flex-[0_0_auto] rounded-[99px]">
        <h2 className="relative w-fit mt-[-1.00px] bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text [font-family:'Inter',Helvetica] font-bold text-transparent text-[26px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] tracking-[-1.2px] sm:tracking-[-1.4px] md:tracking-[-1.56px] lg:tracking-[-1.68px] leading-[34px] sm:leading-[48px] md:leading-[54px] lg:leading-[57.2px] xl:leading-[61.6px]">
          OUR
          <br />
          IMPACT
        </h2>
      </div>

      <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row items-stretch gap-4 sm:gap-5 relative flex-1 w-full lg:max-w-[880px]">
        {impactData.map((item, index) => (
          <Card
            key={index}
            className="flex-1 bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden border-0"
          >
            <CardContent className="flex flex-col items-start gap-8 sm:gap-10 md:gap-12 lg:gap-[60px] p-5 sm:p-6 md:p-7 lg:p-8 relative">
              <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-[36px] sm:text-[40px] md:text-[46px] lg:text-[50px] xl:text-[52px] tracking-[-1.2px] sm:tracking-[-1.3px] md:tracking-[-1.44px] lg:tracking-[-1.52px] xl:tracking-[-1.56px] leading-[40px] sm:leading-[44px] md:leading-[50px] lg:leading-[54px] xl:leading-[57.2px]">
                {item.value}
              </div>

              <div className="flex flex-col items-start gap-2 sm:gap-3 relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-[19px] sm:text-xl md:text-xl lg:text-2xl tracking-[-0.6px] sm:tracking-[-0.66px] md:tracking-[-0.7px] lg:tracking-[-0.72px] leading-[22px] sm:leading-[24px] md:leading-[25px] lg:leading-[26.4px]">
                  {item.title}
                </div>

                <p className="relative self-stretch opacity-80 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[14.5px]  sm:text-sm tracking-[-0.36px] sm:tracking-[-0.42px] leading-[18px] sm:leading-5">
                  {item.description}
                </p>
              </div>

              <Image                 className="absolute top-[-150px] sm:top-[-200px] md:top-[-250px] lg:top-[-299px] left-[-80px] sm:left-[-100px] md:left-[-130px] lg:left-[-168px] w-[150px] sm:w-[200px] md:w-[250px] lg:w-[297px] h-auto object-contain"
                alt="Rectangle"
                src={item.backgroundImage}
                fill
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
