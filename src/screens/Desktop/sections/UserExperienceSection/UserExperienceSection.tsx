import { AlertCircleIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const riskCards = [
  {
    id: 1,
    type: "revenue",
    title: "Scaling triggers\nhidden risk flags",
    description: "Even just $1k/day can cause instant reviews & freezes",
  },
  {
    id: 2,
    type: "stripe",
    title: "Stripe lock your money\nwithout warning",
    description:
      "Even for legit transactions, Stripe can\nhold your funds 120–180+ days without\nclear updates",
  },
  {
    id: 3,
    type: "shopify",
    title: "They always side with the buyer",
    description:
      "They refund clients without asking, leaving you to absorb the loss—even for legitimate sales.",
  },
];

export const UserExperienceSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-[150px]">
      <img
        className="absolute top-[-451px] left-0 w-full h-[1377px] object-cover"
        alt="Rectangle"
        src="/rectangle-9.svg"
      />

      <div className="relative flex flex-col w-full max-w-[1240px] mx-auto items-center gap-14 px-4">
        <header className="inline-flex flex-col items-center gap-5">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-[18px] py-2 bg-[#d0323230] rounded-[48px] border border-solid border-[#d03232] hover:bg-[#d0323230]"
          >
            <AlertCircleIcon className="w-4 h-4 text-[#d03232]" />
            <span className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#d03232] text-base text-center tracking-[0] leading-[17.6px]">
              Critical Business Risk
            </span>
          </Badge>

          <h2 className="w-full max-w-[1002px] [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] text-center tracking-[0] leading-[61.6px]">
            <span className="bg-gradient-to-r  from-[rgba(208,50,50,1)] to-[rgba(255,255,255,1)] bg-clip-text ">
              Why Stripe and Others
              <br />
              Keep Freezing the Dreams of
              <br />
            </span>
            <span className="[font-family:'Jomolhari',Helvetica] text-[#d9d9d9]">
              Independent Entrepreneurs
            </span>
          </h2>
        </header>

        <div className="flex flex-col w-full gap-6">
          <div className="grid grid-cols-2 gap-6">
            <Card className="relative bg-[#1d1c20] rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
              <CardContent className="relative h-[273px] p-0">
                <img
                  className="absolute top-[149px] left-[-257px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                />
                <img
                  className="absolute top-[149px] left-[193px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                />

                <div className="absolute top-[39px] left-6 w-[291px] h-[198px]">
                  <div className="flex w-[291px] h-[198px] flex-col items-start gap-[18px] pl-[20.25px] pr-[92.27px] py-[18px] bg-[#8989890d] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a]">
                    <div className="relative w-[259.5px] h-[167.36px]">
                      <div className="flex w-[259px] h-[42px] items-center justify-between absolute top-0 left-0">
                        <div className="inline-flex flex-col items-start gap-[2.81px]">
                          <div className="[font-family:'Inter',Helvetica] font-normal text-[#d03232] text-2xl tracking-[0] leading-[33.6px] whitespace-nowrap">
                            $28,890.10
                          </div>
                          <div className="[font-family:'Figtree',Helvetica] text-neutral-50 text-sm leading-[19.6px] font-medium tracking-[0] whitespace-nowrap">
                            Monthly Revenue
                          </div>
                        </div>
                        <img
                          className="relative"
                          alt="Value"
                          src="/value.svg"
                        />
                      </div>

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

                      <img
                        className="absolute top-[75px] left-[-3px] w-[262px] h-1.5"
                        alt="Vector"
                        src="/vector-1.svg"
                      />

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

                      <img
                        className="absolute top-[calc(50.00%_-_7px)] right-[118px] w-[15px] h-4"
                        alt="Pointer"
                        src="/pointer.png"
                      />
                    </div>
                  </div>
                </div>

                <div className="inline-flex flex-col items-start gap-3 absolute top-[50px] left-[341px]">
                  <h3 className="[font-family:'Inter',Helvetica] font-medium text-white text-2xl tracking-[0] leading-7">
                    Scaling triggers
                    <br />
                    hidden risk flags
                  </h3>
                  <p className="w-[260px] [font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[19px]">
                    Even just $1k/day can cause instant reviews &amp; freezes
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative bg-[#1d1c20] rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
              <CardContent className="relative h-[273px] p-0">
                <img
                  className="absolute top-[149px] left-[-257px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                />
                <img
                  className="absolute top-[149px] left-[193px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                />

                <div className="absolute top-8 left-[29px] w-[239px] h-[209px]">
                  <div className="w-[216px] h-[173px] gap-[18px] pl-[20.25px] pr-[92.27px] py-[18px] top-0 left-0 rounded-[13.5px] border-[1.56px] border-solid flex flex-col items-start absolute bg-[#8989890d] border-[#ffffff0a]">
                    <div className="inline-flex items-center gap-[9px]">
                      <img
                        className="w-[63.26px] h-[63.26px] rounded-[14px] object-cover"
                        alt="Image"
                        src="/image-2.png"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-[9px] w-full">
                      <div className="flex flex-col items-start justify-center gap-[11.25px] w-full">
                        <div className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#d03232] text-[24.8px] text-center tracking-[0] leading-[27.2px] whitespace-nowrap">
                          $547,39
                        </div>
                        <div className="[font-family:'Open_Sans',Helvetica] text-[15.8px] text-center leading-[17.3px] whitespace-nowrap font-normal text-white tracking-[0]">
                          Stripe
                        </div>
                      </div>
                    </div>
                  </div>
                  <img
                    className="absolute top-[106px] left-[124px] w-[153px] h-[135px]"
                    alt="Group"
                    src="/group-691314571.png"
                  />
                </div>

                <div className="inline-flex flex-col items-start gap-9 absolute top-[calc(50.00%_-_89px)] left-72">
                  <div className="inline-flex flex-col items-start gap-[9.39px]">
                    <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-7">
                      Stripe lock your money
                      <br />
                      without warning
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[19px]">
                      Even for legit transactions, Stripe can
                      <br />
                      hold your funds 120–180+ days without
                      <br />
                      clear updates
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="relative bg-[#1d1c20] rounded-3xl overflow-hidden backdrop-blur-[58px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(58px)_brightness(100%)] border-0">
            <CardContent className="relative h-[273px] p-0">
              <img
                  className="absolute top-[169px] left-[-157px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle-5.svg"
                />
                <img
                  className="absolute top-[169px] -right-[100px] w-[850px] h-[362px]"
                  alt="Rectangle"
                  src="/rectangle.svg"
                />

              <div className="inline-flex flex-col items-start gap-9 absolute top-[calc(50.00%_-_51px)] left-[83px]">
                <div className="inline-flex flex-col items-start gap-[9.39px]">
                  <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-7 whitespace-nowrap">
                    They always side with the buyer
                  </h3>
                  <p className="w-[381px] [font-family:'Inter',Helvetica] font-normal text-white text-sm tracking-[0] leading-[19px]">
                    They refund clients without asking, leaving you to absorb
                    the loss—even for legitimate sales.
                  </p>
                </div>
              </div>

              <div className="w-[337px] h-[188px] gap-[19.8px] pl-[22.27px] pr-[101.45px] py-[19.8px] top-10 left-[674px] rounded-[14.85px] border-[1.72px] border-solid flex flex-col items-start absolute bg-[#8989890d] border-[#ffffff0a]">
                <div className="inline-flex items-center gap-[9.9px]">
                  <img
                    className="w-[69.56px] h-[69.56px] rounded-[18px] object-cover"
                    alt="Image"
                    src="/image-2-1.png"
                  />
                </div>
                <div className="flex flex-col items-start gap-[5.9px] w-full">
                  <div className="flex flex-col items-start justify-center gap-[8.37px] w-full">
                    <div className="[font-family:'Open_Sans',Helvetica] font-semibold text-[#d03232] text-[32px] text-center tracking-[0] leading-[35.2px] whitespace-nowrap">
                      $245,27
                    </div>
                    <div className="[font-family:'Open_Sans',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-[17.6px] whitespace-nowrap">
                      Shopify
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center px-1.5 py-[2.05px] absolute top-[142px] left-[232px] bg-[#d03232] rounded-[101.72px] border-[0.7px] border-solid border-[#ffffff1f] shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#00000029]">
                  <div className="inline-flex items-center justify-center gap-[8.22px] px-[4.11px] py-[2.05px]">
                    <div className="[font-family:'Inter',Helvetica] text-[#ffffff] text-[11px] leading-[15.4px] font-medium tracking-[0] whitespace-nowrap">
                      Refund
                    </div>
                  </div>
                </div>
              </div>

              <img
                className="absolute top-[5px] left-[892px] w-[294px] h-[168px]"
                alt="Content"
                src="/content.svg"
              />

              <img
                className="absolute top-[111px] left-[839px] w-24 h-[97px]"
                alt="Vector"
                src="/vector-13.svg"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
