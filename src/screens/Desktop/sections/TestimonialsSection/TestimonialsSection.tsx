import React from "react";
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

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex items-start w-full max-w-[1400px] mx-auto justify-between pt-20 pb-[50px] px-[100px] rounded-[40px] overflow-hidden">
      <div className="inline-flex items-center gap-2.5 px-0 py-3 relative flex-[0_0_auto] rounded-[99px]">
        <h2 className="relative w-fit mt-[-1.00px] bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] tracking-[-1.68px] leading-[61.6px]">
          OUR
          <br />
          IMPACT
        </h2>
      </div>

      <div className="flex items-center gap-5 relative flex-1 max-w-[880px]">
        {impactData.map((item, index) => (
          <Card
            key={index}
            className="flex-1 bg-[#1d1c20] rounded-3xl overflow-hidden border-0"
          >
            <CardContent className="flex flex-col items-start gap-[60px] p-8 relative">
              <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-[52px] tracking-[-1.56px] leading-[57.2px]">
                {item.value}
              </div>

              <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                <div className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-2xl tracking-[-0.72px] leading-[26.4px]">
                  {item.title}
                </div>

                <p className="relative self-stretch opacity-80 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-sm tracking-[-0.42px] leading-5">
                  {item.description}
                </p>
              </div>

              <img
                className="absolute top-[-299px] left-[-168px] w-[297px] h-[633px]"
                alt="Rectangle"
                src={item.backgroundImage}
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
