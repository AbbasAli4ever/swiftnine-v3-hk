import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const impactData = [
  {
    value: "100+",
    title: "Countries Served",
    description: "Boosting productivity and automating workflows worldwide.",
    backgroundImage: "/rectangle-23.svg",
  },
  {
    value: "1000+",
    title: "Stores Processing",
    description: "Empowering stores to grow with seamless automation.",
    backgroundImage: "/rectangle-27.svg",
  },
  {
    value: "100M€",
    title: "Revenue Impact",
    description: "Driving $100M+ in optimized business growth.",
    backgroundImage: "/rectangle-17.svg",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col lg:flex-row w-full items-start justify-between pt-16 md:pt-20 pb-12 md:pb-[50px] px-4 sm:px-6 md:px-12 lg:px-[100px] gap-12">
      {/* LEFT: Heading */}
      <div className="w-full lg:w-1/3 flex items-start">
        <h2 className="text-center lg:text-left text-transparent bg-[radial-gradient(50%_50%_at_26%_21%,#9243FF_0%,#FFFFFF_100%)] bg-clip-text font-['Inter'] font-normal text-4xl sm:text-5xl lg:text-[56px] tracking-tight leading-tight">
          OUR
          <br className="hidden sm:block" />
          IMPACT
        </h2>
      </div>

      {/* RIGHT: Cards */}
      <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {impactData.map((item, index) => (
          <Card
            key={index}
            className="bg-[#1d1c20] rounded-3xl overflow-hidden border-0 relative"
          >
            <CardContent className="flex flex-col items-start gap-10 p-6 sm:p-8 relative z-10">
              {/* Value */}
              <div className="text-white font-medium text-4xl sm:text-[42px] lg:text-[52px] tracking-tight leading-[1.1]">
                {item.value}
              </div>

              {/* Title + Description */}
              <div className="flex flex-col items-start gap-3 w-full">
                <div className="text-white font-medium text-xl sm:text-2xl tracking-tight leading-snug">
                  {item.title}
                </div>

                <p className="text-white opacity-80 text-sm tracking-tight leading-5">
                  {item.description}
                </p>
              </div>
            </CardContent>

            {/* Background Decoration */}
            <img
              className="absolute top-[-200px] left-[-100px] sm:top-[-260px] sm:left-[-140px] w-[200px] sm:w-[250px] md:w-[297px] h-auto pointer-events-none select-none"
              alt="Decoration"
              src={item.backgroundImage}
            />
          </Card>
        ))}
      </div>
    </section>
  );
};
