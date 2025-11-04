import { PlusIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const FeatureWrapperSection = (): JSX.Element => {
  return (
    <section className="relative w-full rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)]">
       <div className="flex flex-col-reverse items-center gap-8 p-8 lg:flex-row lg:gap-12 lg:p-14">

        <Card className="w-full border-0 lg:w-[464px] h-[376px] bg-[#1d1c20] rounded-3xl overflow-hidden">
          <CardContent className="relative w-full h-full p-0">
            <img
              className="absolute w-[95.91%] h-[73.94%] top-[10.11%] left-[2.16%]"
              alt="Vector"
              src="/vector.svg"
            />

            <div className="inline-flex items-center gap-[6.86px] absolute top-[80px] left-[50px] sm:left-40">
              <div className="inline-flex items-center gap-[11.01px] p-[5.5px] relative flex-[0_0_auto] bg-[#ffffff1f] rounded-[136.22px] shadow-[24.89px_24.89px_41.48px_#232f1a0f,8.3px_8.3px_41.48px_#232f1a0f,24.89px_24.89px_41.48px_#232f1a29] backdrop-blur-[10.37px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(10.37px)_brightness(100%)]">
                <div className="relative w-[16.51px] h-[16.51px] rounded-[8.26px] border-[0.52px] border-solid border-[#ffffff1f] bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)]" />
              </div>

              <Badge className="inline-flex items-center p-[3.03px] relative flex-[0_0_auto] mt-[-1.04px] mb-[-1.04px] mr-[-1.04px] bg-[#ffffff1f] rounded-[150.11px] border-[1.04px] border-solid border-[#ffffff29] shadow-[0px_24.89px_24.89px_-12.44px_#0000000f,0px_12.44px_12.44px_-6.22px_#0000000f,0px_6.22px_6.22px_-3.11px_#0000000f,0px_3.11px_3.11px_-1.56px_#00000008,0px_1.04px_1.04px_-0.52px_#00000003,0px_0px_0px_1.04px_transparent] backdrop-blur-[12.44px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.44px)_brightness(100%)] h-auto">
                <PlusIcon className="relative flex-[0_0_auto] w-4 h-4" />
                <span className="inline-flex justify-center gap-[12.13px] px-[6.07px] py-[3.03px] flex-[0_0_auto] items-center relative">
                  <span className="relative w-fit mt-[-1.52px] [font-family:'Inter',Helvetica] font-normal text-neutral-50 text-[12.4px] tracking-[0] leading-[17.4px] whitespace-nowrap">
                    Hong Kong
                  </span>
                </span>
              </Badge>
            </div>

            <div className="inline-flex items-center gap-[202.23px] p-[12.44px] absolute top-[250px] sm:top-[289px] left-[170px] sm:left-[316px] bg-[#2a292d] rounded-[10.37px] border-[1.04px] border-solid border-[#ffffff14] shadow-[0px_24.89px_24.89px_-12.44px_#0000000f,0px_12.44px_12.44px_-6.22px_#0000000f,0px_6.22px_6.22px_-3.11px_#0000000f,0px_3.11px_3.11px_-1.56px_#00000008,0px_1.04px_1.04px_-0.52px_#00000003,0px_0px_0px_1.04px_transparent] backdrop-blur-[8.57px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8.57px)_brightness(100%)]">
              <div className="inline-flex gap-[7.26px] relative flex-[0_0_auto] flex-col items-start">
                <div className="relative w-[33.19px] h-[8.3px] rounded-[4.15px] bg-[linear-gradient(270deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%),linear-gradient(0deg,rgba(42,41,45,1)_0%,rgba(42,41,45,1)_100%)]" />
                <div className="relative w-fit bg-[linear-gradient(180deg,rgba(109,5,254,1)_0%,rgba(173,115,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[16.6px] tracking-[0] leading-[23.2px] whitespace-nowrap">
                  $18,890.10
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="inline-flex flex-col items-start flex-1 gap-6 text-center lg:text-left lg:items-start">
          <h2 className="relative w-fit text-[56px] leading-[64px] font-normal tracking-[0] font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
            There's a reason the
            <br />
            smartest dropshippers
            <br />
            all have one thing
            <br />
            in common
          </h2>

          <p className="relative w-full max-w-[618px] [font-family:'Inter',Helvetica] font-light text-white text-2xl tracking-[0] leading-[34px]">
            A Hong Kong Company With Protected Payment Processing
          </p>
        </div>
      </div>
    </section>
  );
};
export default FeatureWrapperSection