import React from "react";
import Image from "next/image";
import { Alert, AlertDescription } from "../../../../components/ui/alert";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    icon: "/container-5.svg",
    title: "5+ Years PSP Expertise",
    description:
      "Specialized in Hong Kong payment service provider setups for international entrepreneurs",
  },
  {
    icon: "/container-2.svg",
    title: "Hong Kong Business Formation Expert",
    description:
      "Helped setup 2500+ Hong Kong entities and navigate complex payment compliance requirements",
  },
  {
    icon: "/container-4.svg",
    title: "Global Network Access",
    description:
      "Connected with top PSP providers, compliance experts, and fintech professionals worldwide",
  },
];

const stats = [
  {
    value: "5000+",
    label: "PSPs Approved",
  },
  {
    value: "2500+",
    label: "HK Companies created",
  },
];

const benefits = [
  "Full support until PSP is active",

  "HK Company + Bank formation",
   "Fully active payment processing ",
  "Personal guidance & insider strategies",
];

export const SpecialistServicesSection = () => {
  return (
    <section className="flex flex-col lg:flex-row w-full max-w-[1440px]  sm:mx-6 md:mx-8 lg:mx-auto items-start justify-center gap-8 sm:gap-12 md:gap-16 lg:gap-[106px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[101px] py-8 sm:py-12 lg:py-0 relative">
      <div className="inline-flex flex-col items-start gap-8 sm:gap-10 md:gap-12 lg:gap-[57px] relative flex-[0_0_auto] w-full lg:w-auto">
        <div className="inline-flex flex-col items-start gap-4 sm:gap-5 relative flex-[0_0_auto] w-full">
          <h2 className="font-bold text-[26px] leading-[34px] relative w-full lg:w-fit mt-[-1.00px] bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text text-transparent[-webkit-text-fill-color:transparent]  [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] text-transparent  sm:text-[40px] md:text-[48px] lg:text-[56px] tracking-[0.56px] sm:leading-[48px] md:leading-[58px] lg:leading-[67.2px]">
            <span className=" bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text  [text-fill-color:transparent] tracking-[0.31px]">
              Meet Your
            </span>
            <span className="text-black tracking-[0.31px]">&nbsp;</span>
            <span className="[font-family:'Inter',Helvetica] text-black tracking-[0.31px]">
              PSP Fully{" "}
                
             
              <span className="[font-family:'Inter',Helvetica]">
                Specialist
              </span> 
            </span>
          </h2>

          <p className="relative w-full lg:w-[622px] [font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-base sm:text-lg md:text-xl tracking-[0] leading-[24px] sm:leading-[27px] md:leading-[29.2px]">
            Max is the founder of Prime Circle Banking, specializing in helping
            entrepreneurs access reliable Hong Kong payment service providers
            since 2019.
          </p>
        </div>

        <div className="flex flex-col w-full lg:w-[664px] items-start gap-8 sm:gap-10 md:gap-12 lg:gap-[50px] relative">
          {features.map((feature, index) => (
            <div key={index} className="relative flex items-start w-full gap-3 sm:gap-4">
              <Image                 className="relative flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12"
                alt={feature.title}
                src={feature.icon}
              width={800} height={600} />
              <div className="relative flex flex-col items-start flex-1 gap-1.5 sm:gap-2">
                <h3 className="relative w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base sm:text-lg tracking-[0] leading-5 sm:leading-6">
                  {feature.title}
                </h3>
                <p className="relative w-full [font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-sm sm:text-base tracking-[0] leading-[20px] sm:leading-[22.8px]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="flex flex-col w-full lg:w-[448px] items-start gap-4 sm:gap-5 md:gap-6 py-6 sm:py-7 md:py-[33px] px-6 sm:px-7 md:px-[33px] relative bg-[#17161a] rounded-2xl sm:rounded-3xl shadow-[0px_25px_50px_-12px_#00000040] border-0">
        <CardContent className="w-full p-0">
          <div className="relative w-full h-[120px] sm:h-[140px] md:h-[164px]">
            <div className="flex w-[120px] sm:w-[140px] md:w-[158px] h-6 sm:h-7 items-start absolute top-20 sm:top-24 md:top-28 left-1/2 transform -translate-x-1/2 md:left-28 md:transform-none">
              <div className="relative flex-1 mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-lg sm:text-xl text-center tracking-[0] leading-6 sm:leading-7">
                Swiftnine
              </div>
            </div>
            <Image               className="absolute top-px left-1/2 transform -translate-x-1/2 md:left-[145px] md:transform-none w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] md:w-[98px] md:h-[98px]"
              alt="Swiftnine"
              src="/container-11.svg"
            width={800} height={600} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full mt-5 sm:mt-10 md:mt-[45px]">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-1 px-0 py-[3px] bg-[#212124] rounded-[10px]"
              >
                <div className="flex items-start w-full h-7 sm:h-8">
                  <div className="relative flex-1 mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xl sm:text-2xl text-center tracking-[0] leading-7 sm:leading-8">
                    {stat.value}
                  </div>
                </div>
                <div className="flex items-start w-full h-4">
                  <div className="relative flex-1 mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-xs text-center tracking-[0] leading-4">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Card className="relative w-full mt-4 sm:mt-5 md:mt-6 bg-[#212124] rounded-xl sm:rounded-2xl border border-solid border-[#31415780]">
            <CardContent className="p-0">
              <div className="flex justify-center pt-4 sm:pt-5 md:pt-[25px]">
                <Badge className="h-6 sm:h-7 px-3 sm:px-4 py-1 sm:py-1.5 bg-[#3a383e] rounded-[33554400px] border-0">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-[10px] sm:text-xs tracking-[0.30px] leading-3 sm:leading-4">
                    MONEY BACK GUARANTEE
                  </span>
                </Badge>
              </div>

              <div className="flex justify-center mt-3 sm:mt-4 md:mt-[19px]">
                <div className="w-full h-10 sm:h-12 bg-[linear-gradient(138deg,rgba(151,103,228,1)_0%,rgba(109,5,254,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-3xl sm:text-4xl md:text-5xl text-center tracking-[0] leading-[40px] sm:leading-[48px]">
                  <span className="font-medium text-black">€</span>
                  <span className="[font-family:'Inter',Helvetica] text-black">
                    4000
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-1.5 sm:gap-2 px-4 sm:px-5 md:px-[25px] mt-2 sm:mt-3 md:mt-[12px]">
                <h3 className="relative w-full [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-base sm:text-lg text-center tracking-[0] leading-6 sm:leading-7">
                  Complete Hong Kong PSP Setup
                </h3>
                <p className="relative w-full [font-family:'Inter',Helvetica] font-normal text-[#70707b] text-xs sm:text-sm text-center tracking-[0] leading-4 sm:leading-5">
                  We ensure your complete payment processor
                  <br />
                  setup is ready to go
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 sm:gap-3 px-4 sm:px-5 md:px-[25px] mt-4 sm:mt-5 md:mt-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center w-full h-5 gap-2"
                  >
                    <Image                       className="relative flex-shrink-0 w-3.5 h-3.5 sm:w-4 sm:h-4"
                      alt="Check"
                      src="/icon.svg"
                    width={800} height={600} />
                    <div className="flex items-start">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-xs sm:text-sm tracking-[0] leading-4 sm:leading-5">
                        {benefit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
 <div className="flex flex-col items-start gap-2 sm:gap-3 px-4 sm:px-5 md:px-[25px] mt-4 sm:mt-5 md:mt-6">

              <Alert className="mt-4 sm:mt-5 md:mt-6 bg-[#82181a4c] rounded-[12px] sm:rounded-[14px] border border-solid border-[#9e071180] p-2 sm:p-[13px]">
                <AlertDescription className="flex items-start gap-1.5 sm:gap-2">
                  <Image                     className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5"
                    alt="Warning"
                    src="/icon-1.svg"
                  width={800} height={600} />
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#ffa1a2] text-[10px] sm:text-xs tracking-[0] leading-3 sm:leading-4">
                    Please ensure you have{" "}
                    <span className="[font-family:'Inter',Helvetica] font-bold">
                      €4
                    </span>
                    000 ready before reaching out
                  </span>
                </AlertDescription>
              </Alert>
</div>
              <div className="relative px-4 sm:px-5 md:px-[25px] mt-4 sm:mt-5 md:mt-[21px]">
                <Button 
               onClick={() => {
    // ✅ Google Analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "contact_button_click", {
        event_category: "engagement",
        event_label: "Claim HK Company",
      });
    }

    // ✅ Meta Pixel
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "Contact");
    }

    // ✅ Detect UTM source
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");

    // ✅ WhatsApp message logic
    const whatsappUrl =
      utmSource === "google"
        ? "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team%2C%20I%20found%20you%20on%20Google!%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
        : "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions";

    // ✅ Open WhatsApp
    window.open(whatsappUrl, "_blank");
  }}
                      className="
    relative
    w-full sm:w-auto
    inline-flex items-center justify-center gap-2
    px-3 sm:px-7 py-2.5 sm:py-6
    rounded-xl
    bg-[#6d05fe]
    text-white
    font-bold
    overflow-hidden

    shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]
    transition-all duration-300 ease-out
    hover:scale-[1.03]
    hover:-translate-y-1
    hover:shadow-[0_12px_30px_rgba(109,5,254,0.45)]
    hover:bg-gradient-to-r hover:from-[#7f2bff] hover:to-[#5b00e6]
    active:scale-[0.98]
    ">
                  <div className="hidden sm:block absolute top-[37px] left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
                  <span className="[font-family:'Inter',Helvetica] font-medium  text-[#ffffff] text-sm sm:text-base md:text-lg tracking-[-0.36px] leading-6 sm:leading-7 relative px-2">
                    Start Your Hong Kong PSP Setup
                  </span>
                </Button>
              </div>

              <div className="flex justify-center px-4 sm:px-5 md:px-[25px] mt-3 sm:mt-4 pb-4 sm:pb-5 md:pb-[25px]">
                <span className="[font-family:'Inter',Helvetica] font-normal text-[#70707b] text-[10px] sm:text-xs text-center tracking-[0] leading-3 sm:leading-4">
                  For global entrepreneurs
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col items-start w-full gap-3 sm:gap-4 mt-4 sm:mt-5 md:mt-6">
            <div className="flex items-start w-full">
              <span className="relative flex-1 mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs sm:text-sm text-center tracking-[0] leading-4 sm:leading-5">
                Discover our mutual connections:
              </span>
            </div>

           <Button
  asChild
  variant="outline"
  className="
    w-full h-10 sm:h-11 md:h-[46px]
    bg-[#212124]
    rounded-[12px] sm:rounded-[14px]
    border border-[#31415780]
    transition-all duration-300

    hover:bg-[#212124]
   
  
  "
>
  <a
    href="https://www.instagram.com/swiftninellc/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-1.5 sm:gap-2"
  >
    <Image       className="w-3.5 h-3.5 sm:w-4 sm:h-4"
      alt="Instagram"
      src="/icon-3.svg"
    width={800} height={600} />
    <span className="font-normal text-[#9143ff] text-xs sm:text-sm leading-4 sm:leading-5">
      Instagram
    </span>
  </a>
</Button>

          </div>
        </CardContent>
      </Card>
    </section>
  );
};
