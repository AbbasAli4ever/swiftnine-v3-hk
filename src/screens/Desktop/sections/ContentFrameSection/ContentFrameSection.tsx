import React from "react";
import Image from "next/image";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { ScrollArea, ScrollBar } from "../../../../components/ui/scroll-area";

const transactionData = [
  {
    company: "Meta Platforms Inc.",
    initial: "M",
    bgColor: "bg-[#2b7fff]",
    date: "28 February",
    amount: "+$815.60",
  },
  {
    company: "Stripe Inc.",
    initial: "S",
    bgColor: "bg-[#ad46ff]",
    date: "27 February",
    amount: "+$782",
  },
  {
    company: "Google LLC",
    initial: "G",
    bgColor: "bg-[#00bc7d]",
    date: "25 February",
    amount: "+$460.75",
  },
];

const cryptoData = [
  {
    name: "USD Coin",
    symbol: "USDC",
    description: "Main Coins + Stablecoins",
    value: "US$34,495.80",
    change: "+ 5.7%",
    icon: "/container-6.svg",
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    description: "Main Coin + Centralized",
    value: "US$68,234.50",
    change: "+ 3.2%",
    icon: null,
  },
];

export const ContentFrameSection = () => {
  return (
    <section className="flex flex-col items-center gap-16 px-[101px] py-0 w-full mx-auto max-w-[1450px]">
      <h2 className="relative self-stretch bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text text-transparent[-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[56px] text-center tracking-[0.56px] leading-[67.2px]">
        <span className="tracking-[0.31px]">Service</span>
        <span className="[font-family:'Inter',Helvetica] tracking-[0.31px]">
          {" "}
          built for:
        </span>
      </h2>
      <ScrollArea className="w-full">
        <div className="flex items-center gap-[33px] pb-4">
          <Card className="inline-flex flex-col items-start gap-[23.25px] px-[23.25px] py-9 flex-shrink-0 rounded-[29.06px] overflow-hidden bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(29,28,32,1)_0%,rgba(29,28,32,1)_100%)] border-none relative">
            <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
            <CardContent className="relative z-10 inline-flex flex-col items-start gap-5 p-0">
              <Card className="flex flex-col w-[341.5px] h-[263px] items-start gap-8 bg-zinc-950 rounded-[21px] border-[none] before:content-[''] before:absolute before:inset-0 before:p-1.5 before:rounded-[21px] before:[background:linear-gradient(95deg,rgba(255,255,255,1)_0%,rgba(102,102,102,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                <CardContent className="flex flex-col h-[263px] items-start gap-6 pt-[21px] pb-px px-[21px] w-full bg-[#202023] rounded-[21px] border-[none] shadow-[0px_25px_50px_-12px_#0000001a] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[21px] before:[background:linear-gradient(144deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                  <div className="flex items-start w-full gap-4 h-14">
                    <div className="flex flex-col w-14 h-14 items-start bg-zinc-800 rounded-[14px] overflow-hidden">
                      <div className="w-full h-14 bg-zinc-700" />
                    </div>
                    <div className="flex flex-col items-start flex-1 h-12">
                      <div className="w-full h-7">
                        <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-lg tracking-[0] leading-7 whitespace-nowrap">
                          Order #1293
                        </p>
                      </div>
                      <div className="flex items-start w-full h-5">
                        <p className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm tracking-[0] leading-5">
                          New order received!
                        </p>
                      </div>
                    </div>
                    <Image className="w-5 h-5" alt="Button" src="/button.svg" width={800} height={600} />
                  </div>
                  <div className="flex flex-col h-[141px] items-start gap-3 pt-[17px] pb-0 px-0 w-full border-t [border-top-style:solid] border-[#26262a]">
                    <div className="flex items-center justify-between w-full h-6">
                      <div className="flex w-[38.89px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          Order:
                        </span>
                      </div>
                      <div className="w-[43.95px] h-6">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#00d491] text-base tracking-[0] leading-6 whitespace-nowrap">
                          #1293
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full h-5">
                      <div className="flex w-[57.81px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          Shipping:
                        </span>
                      </div>
                      <div className="flex w-[120.16px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#d3d3d8] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          Standard (3-5 days)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full h-5">
                      <div className="flex w-[52.62px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] text-[#70707b] text-sm leading-5 whitespace-nowrap font-normal tracking-[0]">
                          Address:
                        </span>
                      </div>
                      <div className="flex w-[107.69px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#d3d3d8] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          Roanoke, Oregon
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full h-6">
                      <div className="flex w-[50.78px] h-5 items-start">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          Shipped
                        </span>
                      </div>
                      <div className="w-[46.59px] h-6">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                          $85.00
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <h3 className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-2xl tracking-[0] leading-10 whitespace-nowrap">
                Brand Owners
              </h3>
            </CardContent>
          </Card>
          <Card className="inline-flex flex-col items-start gap-[23.25px] px-[23.25px] py-9 flex-shrink-0 rounded-[29.06px] overflow-hidden bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(29,28,32,1)_0%,rgba(29,28,32,1)_100%)] border-none relative">
            <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
            <CardContent className="relative z-10 inline-flex flex-col items-start gap-5 p-0">
              <Card className="flex flex-col w-[341.75px] items-start gap-4 pt-[22.25px] pb-[12.89px] px-[22.25px] bg-[#212124] rounded-[21px] border-[none] shadow-[0px_22.25px_44.5px_-10.68px_#0000001a] before:content-[''] before:absolute before:inset-0 before:p-[0.89px] before:rounded-[21px] before:[background:linear-gradient(144deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                <CardContent className="flex flex-col w-full gap-4 p-0">
                  <div className="flex h-[17.8px] items-center justify-between w-full">
                    <div className="flex w-[104.6px] h-[17.8px] items-start">
                      <span className="w-fit [font-family:'Inter',Helvetica] text-[#d3d3d8] text-[12.5px] leading-[17.8px] whitespace-nowrap font-normal tracking-[0]">
                        Transaction History
                      </span>
                    </div>
                    <div className="relative w-[53.16px] h-[17.8px]">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#70707b] text-[12.5px] text-center tracking-[0] leading-[17.8px] whitespace-nowrap">
                        See All
                      </span>
                      <Image                         className="absolute top-[3px] left-[41px] w-3 h-3"
                        alt="Icon"
                        src="/icon-6.svg"
                      width={800} height={600} />
                    </div>
                  </div>
                  <div className="flex flex-col h-[156.64px] items-start gap-[14.24px] w-full">
                    {transactionData.map((transaction, index) => (
                      <div
                        key={index}
                        className="flex h-[42.72px] items-center gap-[14.24px] w-full"
                      >
                        <div
                          className={`flex w-[42.72px] h-[42.72px] items-center justify-center ${transaction.bgColor} rounded-[29862542px]`}
                        >
                          <span className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-[14.2px] tracking-[0] leading-[21.4px] whitespace-nowrap">
                            {transaction.initial}
                          </span>
                        </div>
                        <div className="flex flex-col h-[32.04px] items-start flex-1">
                          <div className="flex h-[17.8px] items-start w-full">
                            <span className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[12.5px] tracking-[0] leading-[17.8px]">
                              {transaction.company}
                            </span>
                          </div>
                          <div className="flex h-[14.24px] items-start w-full">
                            <span className="flex-1 [font-family:'Inter',Helvetica] text-[#70707b] text-[10.7px] leading-[14.2px] font-normal tracking-[0]">
                              {transaction.date}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#00d491] text-[12.5px] tracking-[0] leading-[17.8px] whitespace-nowrap">
                            {transaction.amount}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex h-[21.36px] items-center gap-[7.12px] w-full">
                    <div className="w-[84.98px] h-[21.36px]">
                      <span className="text-[14.2px] leading-[21.4px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] tracking-[0] whitespace-nowrap">
                        Media buyers
                      </span>
                    </div>
                    <div className="flex w-[32.33px] h-[19.58px] items-start px-[7.12px] py-[1.78px] bg-[#27272a99] rounded-[3.56px] border-[0.89px] border-solid border-[#3e3e4680]">
                      <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#9e9ea9] text-[10.7px] tracking-[0] leading-[14.2px] whitespace-nowrap">
                        LLC
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <h3 className="w-fit text-2xl leading-10 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] tracking-[0] whitespace-nowrap">
                Media Buyer
              </h3>
            </CardContent>
          </Card>
          <Card className="inline-flex pt-9 pb-[45px] px-[23.25px] flex-shrink-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(29,28,32,1)_0%,rgba(29,28,32,1)_100%)] flex-col items-start gap-[23.25px] rounded-[29.06px] overflow-hidden border-none relative">
            <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
            <CardContent className="relative z-10 inline-flex flex-col items-start gap-5 p-0">
              <div className="w-[341.75px] h-[254px] rounded-[21px] border-[none] bg-zinc-800 before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[21px] before:[background:linear-gradient(144deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" />
              <h3 className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-2xl tracking-[0] leading-10 whitespace-nowrap">
                Luxury &amp; high-ticket Brands
              </h3>
            </CardContent>
          </Card>
          <Card className="inline-flex pt-9 pb-[45px] px-[23.25px] flex-shrink-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(29,28,32,1)_0%,rgba(29,28,32,1)_100%)] flex-col items-start gap-[23.25px] rounded-[29.06px] overflow-hidden border-none relative">
            <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
            <CardContent className="relative z-10 inline-flex flex-col items-start gap-5 p-0">
              <Card className="w-[341.75px] h-[254px] bg-[#212124] rounded-[21px] border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[21px] before:[background:linear-gradient(144deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none relative">
                <CardContent className="p-0">
                  <div className="flex flex-col w-[270px] h-[52px] items-start gap-1 absolute top-[25px] left-[25px]">
                    <div className="flex items-start w-full h-7">
                      <h4 className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xl tracking-[0] leading-7">
                        Affiliate Payouts
                      </h4>
                    </div>
                    <div className="flex items-start w-full h-5">
                      <p className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm tracking-[0] leading-5">
                        Overview of recent earnings and activity
                      </p>
                    </div>
                  </div>
                  <div className="flex w-[270px] h-[46px] items-center gap-3 absolute top-[101px] left-[25px]">
                    <Image                       className="w-[27.25px] h-10"
                      alt="Container"
                      src="/container-10.svg"
                    width={800} height={600} />
                    <div className="flex flex-col w-[94.92px] h-[46px] items-start gap-0.5">
                      <div className="flex items-start w-full h-4">
                        <span className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-xs tracking-[0] leading-4">
                          Total earnings
                        </span>
                      </div>
                      <div className="flex items-start w-full h-7">
                        <span className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xl tracking-[0] leading-7 whitespace-nowrap">
                          $60,340.00
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-[270px] h-[42px] items-center gap-3 absolute top-[163px] left-[25px]">
                    <Image                       className="w-[27.25px] h-10"
                      alt="Container"
                      src="/container-8.svg"
                    width={800} height={600} />
                    <div className="flex flex-col w-[63.84px] h-[42px] items-start gap-0.5">
                      <div className="flex items-start w-full h-4">
                        <span className="flex-1 [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-xs tracking-[0] leading-4">
                          Pending
                        </span>
                      </div>
                      <div className="w-full h-6">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                          $5400.00
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col w-[270px] h-2 items-start pl-0 pr-[40.5px] py-0 absolute top-[221px] left-[25px] bg-[#3a3a3c] rounded-[33554400px] overflow-hidden">
                    <div className="w-full h-2 rounded-[33554400px] bg-[linear-gradient(90deg,rgba(0,188,125,1)_0%,rgba(0,212,146,1)_100%)]" />
                  </div>
                </CardContent>
              </Card>
              <h3 className="w-fit [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-2xl tracking-[0] leading-10 whitespace-nowrap">
                Online Education &amp; Coaching
              </h3>
            </CardContent>
          </Card>
          <Card className="w-96 h-[395px] flex-shrink-0 bg-[#17161a] rounded-3xl overflow-hidden border border-solid border-[#3141574c] shadow-[0px_25px_50px_-12px_#00000040] relative">
            <CardContent className="relative h-full p-0">
              <Image                 className="absolute top-[-6624px] left-[-1786px] w-[136px] h-[136px]"
                alt="Container"
                src="/container-12.svg"
              width={800} height={600} />
              <div className="flex w-[318px] items-start justify-center absolute top-[181px] left-[33px]">
                <h3 className="w-fit [background:radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-2xl text-center tracking-[0] leading-[31px]">
                  Ready to Scale Your
                  <br />
                  PSP Empire?
                </h3>
              </div>
              <div className="absolute top-[245px] left-[33px] w-[318px] h-[46px] flex">
                <p className="w-[302px] h-10 ml-[8.1px] [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-sm text-center tracking-[0] leading-[19.8px]">
                  Contact me directly to unlock unlimited payment processing and
                  scale without limits
                </p>
              </div>
              <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
              <Button className="flex w-[341px] h-[50px] items-center justify-center gap-[7.75px] px-[23.25px] py-[7.75px] absolute top-[323px] left-[calc(50.00%_-_170px)] rounded-[96.88px] overflow-hidden shadow-[0px_0.97px_1.94px_#0d0d120f] bg-[linear-gradient(0deg,rgba(109,5,254,1)_0%,rgba(109,5,254,1)_0%)] border-none hover:opacity-90">
                <div className="absolute top-[37px] left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
                <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[15.5px] tracking-[0] leading-[24.0px] w-fit text-center whitespace-nowrap relative z-10">
                  Contact Us
                </span>
              </Button>
            </CardContent>
          </Card>
          <Card className="flex w-[388.25px] pt-9 pb-[45px] px-[23.25px] flex-shrink-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(29,28,32,1)_0%,rgba(29,28,32,1)_100%)] flex-col items-start gap-[23.25px] rounded-[29.06px] overflow-hidden border-none relative">
            <div className="absolute top-[-70px] left-[-17px] w-[238px] h-[238px] rounded-[119px] blur-[82px] bg-[linear-gradient(270deg,rgba(109,5,254,0.3)_0%,rgba(151,103,228,0.3)_100%)]" />
            <CardContent className="relative z-10 flex flex-col items-start w-full gap-5 p-0">
              <div className="flex flex-col h-[268px] items-start gap-4 w-full">
                {cryptoData.map((crypto, index) => (
                  <Card
                    key={index}
                    className="flex flex-col h-[126px] items-start gap-4 pt-[21px] pb-px px-[21px] w-full bg-[#212124] rounded-2xl border-[none] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-2xl before:[background:linear-gradient(144deg,rgba(255,255,255,1)_0%,rgba(153,153,153,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
                  >
                    <CardContent className="flex flex-col w-full gap-4 p-0">
                      <div className="flex items-start w-full h-10 gap-3">
                        {crypto.icon ? (
                          <Image                             className="w-10 h-10"
                            alt={crypto.name}
                            src={crypto.icon}
                          width={800} height={600} />
                        ) : (
                          <div className="flex w-10 h-10 items-center justify-center bg-[#ff6900] rounded-[33554400px]">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-6 whitespace-nowrap">
                              ₿
                            </span>
                          </div>
                        )}

                        <div className="flex flex-col items-start flex-1 h-10">
                          <div className="flex items-center w-full h-6">|</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </section>
  );
};
