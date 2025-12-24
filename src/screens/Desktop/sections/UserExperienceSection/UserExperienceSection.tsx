import { AlertCircleIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

// const riskCards = [
//   {
//     id: 1,
//     type: "revenue",
//     title: "Scaling triggers\nhidden risk flags",
//     description: "Even just $1k/day can cause instant reviews & freezes",
//   },
//   {
//     id: 2,
//     type: "stripe",
//     title: "Stripe lock your money\nwithout warning",
//     description:
//       "Even for legit transactions, Stripe can\nhold your funds 120–180+ days without\nclear updates",
//   },
//   {
//     id: 3,
//     type: "shopify",
//     title: "They always side with the buyer",
//     description:
//       "They refund clients without asking, leaving you to absorb the loss—even for legitimate sales.",
//   },
// ];

export const UserExperienceSection = () => {
  return (
    <section className="relative w-full py-8 sm:py-12 md:py-16 lg:py-24 xl:py-32 2xl:py-[150px]">
      <Image         className="absolute top-[-150px] sm:top-[-200px] md:top-[-300px] lg:top-[-350px] xl:top-[-400px] 2xl:top-[-451px] left-0 w-full h-[600px] sm:h-[800px] md:h-[1000px] lg:h-[1200px] xl:h-[1300px] 2xl:h-[1377px] object-cover"
        alt="Rectangle"
        src="/rectangle-9.svg"
        fill
      />

      <div className="relative flex flex-col w-full max-w-[1240px] mx-auto items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-14 px-4 sm:px-6 md:px-8 lg:px-10">
        <header className="inline-flex flex-col items-center gap-3 sm:gap-4 md:gap-5">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 md:px-[18px] py-1.5 sm:py-2 bg-[#d0323230] rounded-[48px] border border-solid border-[#d03232] hover:bg-[#d0323230]"
          >
            <AlertCircleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d03232]" />
            <span className="[font-family:'Inter',Helvetica] font-semibold text-[#d03232] text-xs sm:text-sm md:text-base text-center tracking-[0] leading-[17.6px]">
              Critical Business Risk
            </span>
          </Badge>

          <h2 className="w-full max-w-[1002px] px-2 sm:px-4 [font-family:'Inter',Helvetica]  text-transparent font-bold text-[26px] sm:text-[28px] md:text-[36px] lg:text-[42px] xl:text-[48px] 2xl:text-[56px] text-center tracking-[0] leading-[34px] sm:leading-[34px] md:leading-[42px] lg:leading-[48px] xl:leading-[54px] 2xl:leading-[61.6px]">
            <span className="bg-gradient-to-r from-[rgba(208,50,50,1)] to-[rgba(255,255,255,1)] bg-clip-text">
              Why Stripe and Others
              <br />
              Keep Freezing the Dreams of
              <br />
            </span>
            <span className="[font-family:'Inter',Helvetica] text-[#d9d9d9]">
              Independent Entrepreneurs
            </span>
          </h2>
        </header>

        <div className="flex flex-col w-full gap-4 sm:gap-5 md:gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
              <CardContent className="relative h-auto min-h-[200px] sm:min-h-[240px] md:min-h-[260px] lg:h-[273px] p-4 sm:p-5 md:p-6 lg:p-0 flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-5 md:gap-6 lg:gap-0">
                <Image                   className="hidden lg:block absolute top-[149px] left-[-257px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                width={800} height={600} />
                <Image                   className="hidden lg:block absolute top-[149px] left-[193px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                width={800} height={600} />

                <div className="relative lg:absolute lg:top-[39px] lg:left-6 w-full sm:w-[291px] max-w-full lg:max-w-[291px] h-auto lg:h-[198px]">
                  <div className="flex w-full sm:w-[291px] h-auto sm:h-[198px] flex-col items-start gap-3 sm:gap-[18px] p-4 sm:pl-[20.25px] sm:pr-[92.27px] sm:py-[18px] bg-[#8989890d] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a]">
                    <div className="relative w-full sm:w-[259.5px] h-auto sm:h-[167.36px]">
                      <div className="flex w-full sm:w-[259px] h-auto sm:h-[42px] items-center justify-between relative sm:absolute top-0 left-0 mb-3 sm:mb-0">
                        <div className="inline-flex flex-col items-start gap-[2.81px]">
                          <div className="[font-family:'Inter',Helvetica] font-bold text-[#d03232] text-lg sm:text-xl md:text-2xl tracking-[0] leading-[28px] sm:leading-[33.6px] whitespace-nowrap">
                            $28,890.10
                          </div>
                          <div className="[font-family:'Inter',Helvetica] text-neutral-50 text-xs sm:text-sm leading-[16px] sm:leading-[19.6px] font-medium tracking-[0] whitespace-nowrap">
                            Monthly Revenue
                          </div>
                        </div>
                        {/* <Image                           className="relative w-8 h-8 sm:w-auto sm:h-auto"
                          alt="Value"
                          src="/value.svg"
                        width={800} height={600} /> */}
                      </div>
{/* 
                      <div className="hidden sm:block">
                        <div className="absolute top-[117px] left-px w-[26px] h-[50px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.35px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="w-[27.41px] h-[27.41px] bg-[#ffffff0f] rounded-[5.62px] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)]" />
                        </div>

                        <div className="absolute top-24 left-[29px] w-[26px] h-[72px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[37.95px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[86px] left-[59px] w-[26px] h-[81px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[47.08px] bg-[#ffffff0a] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[127px] left-[88px] w-[26px] h-[41px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[26.7px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[63px] left-[117px] w-[26px] h-[104px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff0f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[93.46px] shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#ffffff29] bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_64%),linear-gradient(180deg,rgba(151,103,228,1)_0%,rgba(146,67,255,1)_100%),linear-gradient(0deg,rgba(208,50,50,1)_0%,rgba(208,50,50,1)_100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[67px] left-[146px] w-[26px] h-[100px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[84.33px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[83px] left-[175px] w-[26px] h-[84px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[72.38px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[110px] left-[204px] w-[26px] h-[58px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[40.06px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <div className="absolute top-[83px] left-[233px] w-[26px] h-[84px] flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid border-[#ffffff1f] backdrop-blur-[12.39px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.39px)_brightness(100%)]">
                          <div className="h-[55.52px] bg-[#ffffff0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)] w-[27.41px] rounded-[5.62px]" />
                        </div>

                        <Image                           className="absolute top-[75px] left-[-3px] w-[262px] h-1.5"
                          alt="Vector"
                          src="/vector-1.svg"
                        width={800} height={600} />

                        <div className="flex w-[69px] h-[19px] items-center gap-[4.65px] absolute top-[66px] left-[120px]">
                          <div className="inline-flex items-center gap-[7.46px] p-[3.73px] bg-[#ffffff33] rounded-[92.31px] border-[0.7px] border-solid border-[#ffffff1a] shadow-[16.87px_16.87px_28.11px_#232f1a0f,5.62px_5.62px_28.11px_#232f1a0f,16.87px_16.87px_28.11px_#232f1a0f] backdrop-blur-[7.03px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(7.03px)_brightness(100%)]">
                            <div className="w-[11.19px] h-[11.19px] bg-[#ffffff] rounded-[5.59px] border-[0.35px] border-solid border-[#e0e2df]" />
                          </div>
                          <div className="inline-flex items-center p-[2.05px] bg-[#d03232] rounded-[101.72px] border-[0.7px] border-solid border-[#ffffff1f] shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#00000029]">
                            <div className="inline-flex items-center justify-center gap-[8.22px] px-[4.11px] py-[2.05px]">
                              <div className="[font-family:'Inter',Helvetica] text-[#ffffff] text-[11px] leading-[15.4px] font-medium tracking-[0] whitespace-nowrap">
                                Under Review
                              </div>
                            </div>
                          </div>
                        </div>

                        <Image                           className="absolute top-[calc(50.00%_-_7px)] right-[118px] w-[15px] h-4"
                          alt="Pointer"
                          src="/pointer.png"
                        width={800} height={600} />
                      </div> */}
<div className="relative w-full flex justify-center">
  <Image     src="/bars.png"
    alt="Bars"
    className="
      w-full
      max-w-[320px]
      sm:max-w-[480px]
      md:max-w-[600px]
      h-auto
      lg:mt-10 
      mt-0
    "
  width={800} height={600} />
</div>

                    
                    </div>
                  </div>
                </div>

                <div className="relative lg:absolute lg:top-[50px] lg:left-[341px] inline-flex flex-col items-start gap-2 sm:gap-3 w-full lg:w-auto">
                  <h3 className="[font-family:'Inter',Helvetica] font-medium text-white text-lg sm:text-xl md:text-2xl tracking-[0] leading-6 sm:leading-7 md:leading-8">
                    Scaling triggers
                    <br />
                    hidden risk flags
                  </h3>
                  <p className="w-full sm:w-[260px] [font-family:'Inter',Helvetica] font-extralight  text-white text-sm sm:text-sm md:text-base tracking-[0] leading-[18px] sm:leading-[19px] md:leading-[21px]">
                    Even just $1k/day can cause instant reviews &amp; freezes
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
              <CardContent className="relative h-auto min-h-[200px] sm:min-h-[240px] md:min-h-[260px] lg:h-[273px] p-4 sm:p-5 md:p-6 lg:p-0 flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-5 md:gap-6 lg:gap-0">
                <Image                   className="hidden lg:block absolute top-[149px] left-[-257px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                width={800} height={600} />
                <Image                   className="hidden lg:block absolute top-[149px] left-[193px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                width={800} height={600} />

                <div className="relative lg:absolute lg:top-8 lg:left-[29px] w-full sm:w-[239px] max-w-full  lg:max-w-[239px] h-auto lg:h-[209px]">
                  <div className="w-full sm:w-[216px] h-auto sm:h-[173px] gap-3 sm:gap-[18px] p-4 sm:pl-[20.25px] sm:pr-[92.27px] sm:py-[18px] rounded-[13.5px] border-[1.56px] border-solid flex flex-col items-start relative sm:absolute top-0 left-0 bg-[#8989890d] border-[#ffffff0a]">
                    <div className="inline-flex items-center gap-[9px]">
                      <Image                         className="w-12 h-12 sm:w-[63.26px] sm:h-[63.26px] rounded-[14px] object-cover"
                        alt="Image"
                        src="/image-2.png"
                      width={800} height={600} />
                    </div>
                    <div className="flex flex-col items-start gap-2 sm:gap-[9px] w-full">
                      <div className="flex flex-col items-start justify-center gap-1 sm:gap-[11.25px] w-full">
                        <div className="[font-family:'Inter',Helvetica] font-semibold text-[#d03232] text-[19px] sm:text-[24.8px] text-center tracking-[0] leading-[24px] sm:leading-[27.2px] whitespace-nowrap">
                          $547,39
                        </div>
                        <div className="[font-family:'Inter',Helvetica] text-sm sm:text-[15.8px] text-center leading-[16px] sm:leading-[17.3px] whitespace-nowrap font-normal text-white tracking-[0]">
                          Stripe
                        </div>
                      </div>
                    </div>
                  </div>
                  <Image                     className="hidden sm:block absolute top-[106px] left-[124px] w-[153px] h-[135px]"
                    alt="Group"
                    src="/group-691314571.png"
                  width={800} height={600} />
                </div>

                <div className="relative lg:absolute lg:top-[calc(50.00%_-_89px)] lg:left-72 inline-flex flex-col items-start gap-3 sm:gap-4 md:gap-9 w-full lg:w-auto">
                  <div className="inline-flex flex-col items-start gap-2 sm:gap-[9.39px] px-1">
                    <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg sm:text-xl md:text-2xl tracking-[0] leading-6 sm:leading-7 md:leading-8">
                      Stripe lock your money
                      <br />
                      without warning
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-extralight  text-white text-sm sm:text-sm md:text-base tracking-[0] leading-[18px] sm:leading-[19px] md:leading-[21px]">
                      Even for legit transactions, Stripe can
                     
                      hold your funds 120–180+ days without
                      <br className="hidden md:block" />
                      clear updates
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="relative bg-[#1d1c20] rounded-2xl sm:rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
            <CardContent className="relative h-auto min-h-[200px] sm:min-h-[240px] md:min-h-[260px] lg:h-[273px] p-4 sm:p-5 md:p-6 lg:p-0 flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-5 md:gap-6 lg:gap-0 justify-between">
              <Image                   className="hidden lg:block absolute top-[169px] left-[-157px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                width={800} height={600} />
                <Image                   className="hidden lg:block absolute top-[169px] -right-[100px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                width={800} height={600} />

              <div className="relative lg:absolute lg:top-[calc(50.00%_-_51px)] lg:left-[83px] inline-flex flex-col items-start gap-3 sm:gap-4 md:gap-9 order-2 lg:order-1 w-full lg:w-auto">
                <div className="inline-flex flex-col items-start gap-2 sm:gap-[9.39px] px-1">
                  <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg sm:text-xl md:text-2xl tracking-[0] leading-6 sm:leading-7 md:leading-8">
                    They always side with the buyer
                  </h3>
                  <p className="w-full sm:w-[381px] [font-family:'Inter',Helvetica] font-extralight text-white text-sm sm:text-sm md:text-base tracking-[0] leading-[18px] sm:leading-[19px] md:leading-[21px]">
                    They refund clients without asking, leaving you to absorb
                    the loss—even for legitimate sales.
                  </p>
                </div>
              </div>

              <div className="relative lg:absolute w-full sm:w-[337px] lg:max-w-[337px] max-w-[100%] h-auto sm:h-[188px] gap-3 sm:gap-[19.8px] p-4 sm:pl-[22.27px] sm:pr-[101.45px] sm:py-[19.8px] lg:top-10 lg:left-[674px] rounded-[14.85px] border-[1.72px] border-solid flex flex-col items-start bg-[#8989890d] border-[#ffffff0a] order-1 lg:order-2">
                <div className="inline-flex items-center gap-[9.9px]">
                  <Image                     className="w-14 h-14 sm:w-[69.56px] sm:h-[69.56px] rounded-[18px] object-cover"
                    alt="Image"
                    src="/image-2-1.png"
                  width={800} height={600} />
                </div>
                <div className="flex flex-col items-start gap-[5.9px] w-full">
                  <div className="flex flex-col items-start justify-center gap-1 sm:gap-[8.37px] w-full">
                    <div className="[font-family:'Inter',Helvetica] font-semibold text-[#d03232] text-[19px] sm:text-[24.8px] text-center tracking-[0] leading-[28px] sm:leading-[32px] md:leading-[35.2px] whitespace-nowrap">
                      $245,27
                    </div>
                    <div className="[font-family:'Inter',Helvetica] font-normal text-white text-sm sm:text-base text-center tracking-[0] leading-[16px] sm:leading-[17.6px] whitespace-nowrap">
                      Shopify
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center px-2 sm:px-1.5 py-[2.05px] relative sm:absolute sm:top-[142px] sm:left-[232px] bg-[#d03232] rounded-[101.72px] border-[0.7px] border-solid border-[#ffffff1f] shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#00000029] mt-2 sm:mt-0">
                  <div className="inline-flex items-center justify-center gap-[8.22px] px-[4.11px] py-[2.05px]">
                    <div className="[font-family:'Inter',Helvetica] text-[#ffffff] text-[11px] leading-[15.4px] font-medium tracking-[0] whitespace-nowrap">
                      Refund
                    </div>
                  </div>
                </div>
              </div>

              <Image                 className="hidden lg:block absolute top-[5px] left-[892px] w-[294px] h-[168px]"
                alt="Content"
                src="/content.svg"
              width={800} height={600} />

              <Image                 className="hidden lg:block absolute top-[111px] left-[839px] w-24 h-[97px]"
                alt="Vector"
                src="/vector-13.svg"
              width={800} height={600} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
