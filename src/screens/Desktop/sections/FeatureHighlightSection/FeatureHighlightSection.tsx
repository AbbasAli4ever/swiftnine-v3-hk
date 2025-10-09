import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const FeatureHighlightSection = (): JSX.Element => {
  return (
    <section className="relative w-full rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)]">
      <div className="flex flex-col gap-8 p-6 lg:flex-row sm:p-8 lg:p-12">
        {/* LEFT TEXT */}
        <div className="flex flex-col items-center flex-1 gap-6 text-center lg:text-left lg:items-start">
          <h2 className="text-[50px] sm:text-[60px] lg:text-[70px] leading-[38px] sm:leading-[48px] lg:leading-[64px] font-normal font-['Inter'] tracking-[0] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
            You built a real business.
            <br />
            You serve real customers.
          </h2>

          <p className="max-w-[727px] [font-family:'Inter',Helvetica] font-light text-white text-base sm:text-lg lg:text-2xl tracking-[0] leading-[28px] sm:leading-[30px] lg:leading-[34px]">
            But one bad day, one competitor&#39;s fake complaints, or one
            algorithm glitch... And everything you&#39;ve built vanishes
            overnight.
          </p>
        </div>

        {/* RIGHT SIDE GRAPHIC SECTION */}
        <div className="relative w-full lg:w-[419px] h-[380px] sm:h-[400px] lg:h-[433px] bg-[#1d1c20] rounded-3xl overflow-hidden flex-shrink-0 mx-auto">
          <img
            className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[70%] sm:w-[80%] lg:w-[419px] h-auto"
            alt="Graphic"
            src="/graphic.svg"
          />

          {/* CARD 1 */}
          <Card className="absolute top-[5%] left-[5%] w-[80%] sm:w-[70%] h-[150px] sm:h-[170px] bg-[#2a292d] border-0 rounded-[15px] overflow-hidden shadow-[-8px_8px_11px_#0b0b0b2b]">
            <CardContent className="flex flex-col h-full gap-4 p-4">
              <div className="flex items-center gap-4">
                <h3 className="opacity-80 text-white text-base sm:text-[17px] leading-[26px] font-medium">
                  Today&apos;s Sales
                </h3>
              </div>

              <div className="relative flex-1">
                <div className="absolute top-[40%] left-2 sm:left-4 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="opacity-80 text-white text-sm sm:text-[15px] font-medium">
                      10 products sold
                    </span>

                    <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-400 rounded-full">
                      <span className="text-[#0b0b0b] text-[12px] font-medium">
                        100%
                      </span>
                      <img
                        className="w-2 sm:w-[8px] h-2 sm:h-[8px]"
                        alt="Group"
                        src="/group-54-1.png"
                      />
                    </div>
                  </div>
                </div>

                <img
                  className="absolute bottom-0 left-0 w-full h-auto"
                  alt="Chart"
                  src="/chart-1.svg"
                />
              </div>
            </CardContent>
          </Card>

          {/* CARD 2 */}
          <Card className="absolute bottom-2 right-[5%] w-[70%] sm:w-[227px] h-[180px] sm:h-[200px] bg-[#2a292d] border-[2px] border-solid border-[#ffffff0d] rounded-[18px] overflow-hidden shadow-[-9px_9px_12px_#0000002b]">
            <CardContent className="flex flex-col h-full gap-4 p-4">
              <div className="flex items-start justify-between">
                <h3 className="opacity-80 text-white text-base sm:text-[17px] font-medium">
                  Total Sales
                </h3>
              </div>

              <div className="relative flex-1">
                <div className="absolute top-[10%]  left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
                  <p className="opacity-80 text-white text-sm sm:text-[15px] text-center font-medium">
                    Since previous
                    <br />
                    30 days
                  </p>

                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#d03232] rounded-full">
                    <span className="text-white text-[12px] font-medium">
                      1%
                    </span>
                    <img
                      className="w-2 sm:w-[9px] h-2 sm:h-[9px]"
                      alt="Group"
                      src="/group-54.png"
                    />
                  </div>
                </div>

                <img
                  className="absolute bottom-0 left-0 w-full h-auto"
                  alt="Chart"
                  src="/chart-2.svg"
                />
              </div>
            </CardContent>
          </Card>

          <img
            className="absolute top-[45%] left-[6%] sm:left-[17%] w-[60px] sm:w-[80px] lg:w-[100px] h-auto"
            alt="Vector"
            src="/vector-13.svg"
          />
        </div>
      </div>
    </section>
  );
};
