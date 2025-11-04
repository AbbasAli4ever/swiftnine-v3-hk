import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

// const riskCards = [
//   {
//     id: 1,
//     type: "shopify",
//     title: "Shopify stores suspended\nwithout warning",
//     amount: "$245,27",
//     platform: "Shopify",
//     image: "/image-2.webp",
//     group: "/group-691314571.png",
//     bgRectangles: ["/rectangle-14.svg", "/rectangle-26.svg"],
//     bgPositions: ["top-[170px] left-[-450px]", "top-[170px] left-[210px]"],
//   },
//   {
//     id: 2,
//     type: "stripe",
//     title: "Stripe accounts frozen with\nthousands inside",
//     amount: "$547,39",
//     platform: "Stripe",
//     image: "/image-2-1.webp",
//     group: "/group-691314571-1.png",
//     bgRectangles: ["/rectangle-19.svg", "/rectangle-15.svg"],
//     bgPositions: ["top-[179px] left-[-357px]", "top-[169px] left-[193px]"],
//   },
// ];

const barChartData = [
  {
    height: "h-[50px]",
    innerHeight: "h-[27.41px]",
    top: "top-[117px]",
    left: "left-px",
  },
  {
    height: "h-[72px]",
    innerHeight: "h-[37.95px]",
    top: "top-24",
    left: "left-[29px]",
  },
  {
    height: "h-[81px]",
    innerHeight: "h-[47.08px]",
    top: "top-[86px]",
    left: "left-[59px]",
  },
  {
    height: "h-[41px]",
    innerHeight: "h-[26.7px]",
    top: "top-[127px]",
    left: "left-[88px]",
  },
  {
    height: "h-[104px]",
    innerHeight: "h-[93.46px]",
    top: "top-[63px]",
    left: "left-[117px]",
    highlighted: true,
  },
  {
    height: "h-[100px]",
    innerHeight: "h-[84.33px]",
    top: "top-[67px]",
    left: "left-[146px]",
  },
  {
    height: "h-[84px]",
    innerHeight: "h-[72.38px]",
    top: "top-[83px]",
    left: "left-[175px]",
  },
  {
    height: "h-[58px]",
    innerHeight: "h-[40.06px]",
    top: "top-[110px]",
    left: "left-[204px]",
  },
  {
    height: "h-[84px]",
    innerHeight: "h-[55.52px]",
    top: "top-[83px]",
    left: "left-[233px]",
  },
];

export const UserExperienceSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-[10px] lg:py-[150px] ">
      <img
        className="absolute top-[calc(50%_-_601px)] left-1/2 -translate-x-1/2 w-full h-[1377px]"
        alt="Background"
        src="/rectangle-16.svg"
      />

      <div className="relative w-full  mx-auto">
        <header className="flex flex-col items-center gap-5 mb-14">
          <Badge
            variant="outline"
            className="bg-[#d0323230] border-[#d03232] text-[#d03232] px-[18px] py-2 rounded-[48px] h-auto"
          >
            <img className="w-4 h-4 mr-1.5" alt="Alert" src="/svg-2.svg" />
            <span className="text-base font-semibold">
              Critical Business Risk
            </span>
          </Badge>
          <h2 className="text-5xl font-medium text-center   font-['Inter'] bg-clip-text text-transparent bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
            The Silent Business Killer
            <br />
            Destroying eCommerce Dreams
          </h2>

        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5">


            <Card className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[58px] h-[310px]">
              <CardContent className="relative h-full">
                {/* Background Decorations (no change) */}
                <img
                  className="absolute top-[170px] left-[-450px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-14.svg"
                />
                <img
                  className="absolute top-[170px] left-[210px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-26.svg"
                />

                {/* Content Container */}
                <div className="flex flex-col items-center justify-center h-full sm:flex-row sm:items-center sm:justify-start ">

                  {/* Image Box */}
                  <div className="relative w-[239px] h-[209px] shrink-0">
                    <div className="flex flex-col w-[216px] h-[173px] gap-[18px] pl-[20.25px] pr-[92.27px] py-[18px] bg-[#8989890d] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a]">
                      <img
                        className="w-[63.26px] h-[63.26px] rounded-[12.5px] object-cover"
                        alt="Shopify logo"
                        src="/image-2.webp"
                      />
                      <div className="flex flex-col gap-[9px]">
                        <div className="font-semibold text-[#d03232] text-[24.8px] text-center leading-[27.2px]">
                          $245,27
                        </div>
                        <div className="font-normal text-white text-[15.8px] text-center leading-[17.3px]">
                          Shopify
                        </div>
                      </div>
                    </div>

                    <img
                      className="absolute top-[106px] left-[124px] w-[153px] h-[135px]"
                      alt="Warning icon"
                      src="/group-691314571.png"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="text-left sm:text-left">
                    <h3 className="font-medium text-white text-[22px] sm:text-[22px] leading-7">
                      Shopify stores suspended
                      <br />
                      without warning
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>



            <div className="grid grid-cols-1 gap-5 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2">
              <Card className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[58px] h-[290px]">
                <CardContent className="relative flex items-center justify-center h-full p-0">
                  <div className="relative z-10 flex flex-col items-center gap-3.5 p-5 text-center">
                    <div className="relative w-[278px] h-[178px]">
                      <div className="w-[278px] h-[178px] flex rounded-[16.28px] overflow-hidden">
                        <div className="mt-[11.5px] w-[250px] h-[164px] flex flex-col gap-[23.6px] rounded-lg shadow-[0px_0px_19.67px_#0000000f]">
                          <div className="flex ml-[3.7px] w-[98px] h-[50px] mt-[-6.6px] flex-col gap-3">
                            <div className="[font-family:'Inter',Helvetica] text-[#d03232] text-[28px] tracking-[-1.82px] leading-[26.7px] font-normal">
                              1%
                            </div>

                            <div className="[font-family:'Figtree',Helvetica] text-[#ffffff] text-sm tracking-[-0.49px] leading-[10.7px] font-normal">
                              Dispute Rate
                            </div>
                          </div>

                          <img
                            className="ml-1 w-[238px] h-24"
                            alt="Metric chart"
                            src="/matric-section.svg"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="w-[266px] text-left [font-family:'Inter',Helvetica] font-medium text-white text-[22px] leading-7">
                      PayPal limiting accounts at 1% dispute rate
                    </p>
                  </div>

                  <img
                    className="absolute top-[190px] -left-80 w-[838px] h-[322px]"
                    alt="Background decoration"
                    src="/rectangle-13.svg"
                  />
                </CardContent>
              </Card>

              <Card className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[58px] h-[286px]">
                <CardContent className="relative h-full">
                  <div className="absolute top-[439px] left-[calc(50%_+_50px)] [font-family:'Open_Sans',Helvetica] font-semibold text-white text-[32px] text-center leading-[35.2px] whitespace-nowrap">
                    Intelligent Task Management
                  </div>

                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[278px] flex flex-col gap-4">
                    <div className="relative w-[259.5px] h-[167.36px]">
                      <div className="flex w-[259px] h-[42px] items-center justify-between absolute top-0 left-1/2 -translate-x-1/2">
                        <div className="flex flex-col gap-[2.81px]">
                          <div className="[font-family:'Inter',Helvetica] font-normal text-[#d03232] text-2xl leading-[33.6px]">
                            $28,890.10
                          </div>

                          <div className="[font-family:'Figtree',Helvetica] font-medium text-neutral-50 text-sm leading-[19.6px]">
                            Monthly Revenue
                          </div>
                        </div>

                      <img
  className="mt-[-9.22px] mb-[-31.71px] mr-[-29.00px]"
  alt="Value indicator"
  src="/value.svg"
  width={100}   // set the actual width of your SVG
  height={100}  // set the actual height of your SVG
/>

                      </div>

                      {barChartData.map((bar, index) => (
                        <div
                          key={index}
                          className={`absolute ${bar.top} ${bar.left} w-[26px] ${bar.height} flex items-end justify-center rounded-[5.62px] overflow-hidden border-[0.7px] border-solid ${bar.highlighted ? "border-[#ffffff0f]" : "border-[#ffffff1f]"} backdrop-blur-[12.39px]`}
                        >
                          <div
                            className={`${bar.innerHeight} w-[27.41px] rounded-[5.62px] ${bar.highlighted
                              ? "shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#ffffff29] bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_64%),linear-gradient(180deg,rgba(151,103,228,1)_0%,rgba(146,67,255,1)_100%),linear-gradient(0deg,rgba(208,50,50,1)_0%,rgba(208,50,50,1)_100%)]"
                              : "bg-[#ffffff0f] backdrop-blur-[7.03px]"
                              }`}
                          />
                        </div>
                      ))}

                      <img
                        className="absolute top-[75px] left-[-3px] w-[262px] h-1.5"
                        alt="Chart line"
                        src="/vector-1.svg"
                      />

                      <div className="flex w-[69px] h-[19px] items-center gap-[4.65px] absolute top-[66px] left-[120px]">
                        <div className="inline-flex items-center gap-[7.46px] p-[3.73px] bg-[#ffffff33] rounded-[92.31px] border-[0.7px] border-solid border-[#ffffff1a] shadow-[16.87px_16.87px_28.11px_#232f1a0f,5.62px_5.62px_28.11px_#232f1a0f,16.87px_16.87px_28.11px_#232f1a0f] backdrop-blur-[7.03px]">
                          <div className="w-[11.19px] h-[11.19px] bg-[#ffffff] rounded-[5.59px] border-[0.35px] border-solid border-[#e0e2df]" />
                        </div>

                        <Badge className="bg-[#d03232] border-[#ffffff1f] text-white text-[11px] px-[4.11px] py-[2.05px] h-auto rounded-[101.72px] shadow-[0px_0.7px_0px_#ffffff05,0px_0px_0px_0.7px_#ffffff03,0px_-7.03px_11.24px_-2.81px_#ffffff0a,0px_7.03px_13.35px_2.81px_#00000029]">
                          Under Review
                        </Badge>
                      </div>

                      <img
                        className="absolute top-1/2 -translate-y-1/2 right-[118px] w-[15px] h-4"
                        alt="Pointer"
                        src="/pointer.png"
                      />
                    </div>

                    <p className="w-[266px] [font-family:'Inter',Helvetica] font-medium text-white text-[22px] leading-7">
                      Months of revenue locked away in &#34;reviews&#34;
                    </p>
                  </div>

                  <img
                    className="absolute top-[200px] -left-80 w-[838px] h-[322px]"
                    alt="Background decoration"
                    src="/rectangle-25.svg"
                  />
                </CardContent>
              </Card>
            </div>

          </div>

          <div className="flex flex-col gap-5">


            <Card className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[58px] h-[310px]">
              <CardContent className="relative h-full">
                {/* Background Decorations (no change) */}
                <img
                  className="absolute top-[170px] left-[-450px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-14.svg"
                />
                <img
                  className="absolute top-[170px] left-[210px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-26.svg"
                />

                {/* Content Container */}
                <div className="flex flex-col items-center justify-center h-full sm:flex-row sm:items-center sm:justify-start ">

                  {/* Image Box */}
                  <div className="relative w-[239px] h-[209px] shrink-0">
                    <div className="flex flex-col w-[216px] h-[173px] gap-[18px] pl-[20.25px] pr-[92.27px] py-[18px] bg-[#8989890d] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a]">
                      <img
                        className="w-[63.26px] h-[63.26px] rounded-[12.5px] object-cover"
                        alt="Shopify logo"
                        src="/image-2-1.webp"
                      />
                      <div className="flex flex-col gap-[9px]">
                        <div className="font-semibold text-[#d03232] text-[24.8px] text-center leading-[27.2px]">
                          $547,39
                        </div>
                        <div className="font-normal text-white text-[15.8px] text-center leading-[17.3px]">
                          Stripe
                        </div>
                      </div>
                    </div>

                    <img
                      className="absolute top-[106px] left-[124px] w-[153px] h-[135px]"
                      alt="Warning icon"
                      src="/group-691314571.png"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="text-left sm:text-left ">
                    <h3 className="font-medium text-white text-[22px] sm:text-[22px] leading-7">
                      Stripe accounts frozen with
                      <br />
                      thousands inside
                    </h3>

                  </div>
                </div>
              </CardContent>
            </Card>



















            <Card className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[58px] h-[310px] md:h-[290px]">
              <CardContent className="relative h-full">
                {/* Background Decorations (no change) */}
                <img
                  className="absolute top-[170px] left-[-450px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-14.svg"
                />
                <img
                  className="absolute top-[170px] left-[210px] w-[838px] h-[322px]"
                  alt="Background decoration"
                  src="/rectangle-26.svg"
                />

                {/* Content Container */}
                <div className="flex flex-col items-center justify-center h-full sm:flex-row sm:items-center sm:justify-start ">

                  {/* Image Box */}
                  <div className="relative w-[239px] h-[209px] shrink-0">
                    <div className="flex flex-col w-[216px] h-[173px] gap-[18px] pl-[20.25px] pr-[92.27px] py-[18px] bg-[#8989890d] rounded-[13.5px] border-[1.56px] border-solid border-[#ffffff0a]">
                      <img
                        className="w-[63.26px] h-[63.26px] rounded-[12.5px] object-cover"
                        alt="Shopify logo"
                        src="/chart.png"
                      />
                      <div className="flex flex-col gap-[9px]">
                        <div className="font-semibold text-[#d03232] text-[24.8px] text-center leading-[27.2px]">
                          $18,890,00
                        </div>
                        <div className="font-normal text-white text-[15.8px] text-center leading-[17.3px]">
                          Stripe
                        </div>
                      </div>
                    </div>

                    <img
                      className="absolute top-[106px] left-[124px] w-[153px] h-[135px]"
                      alt="Warning icon"
                      src="/group-691314571.png"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="text-left sm:text-left ">
                    <h3 className="font-medium text-white text-[22px] sm:text-[22px] leading-7">
                      Business dreams crushed
                      <br />
                      by algorithmic decisions
                    </h3>

                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
export default UserExperienceSection