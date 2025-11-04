import React, { useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Modal } from "../../../../components/ui/Modal";

const features = [
  {
    icon: "/image-4.webp",
    ellipse: "/ellipse-207-3.svg",
    title: "Hong Kong Company",
    description: "Registration in 3-4 days",
    rectangle: "/rectangle-22.svg",
  },
  {
    icon: "/image-3.webp",
    ellipse: "/ellipse-207-2.svg",
    title: "PayPal Business",
    description: "6% dispute tolerance (vs 1% elsewhere)",
    rectangle: "/rectangle-18.svg",
  },
  {
    icon: "/image-5.webp",
    ellipse: "/ellipse-207-1.svg",
    title: "Airwallex Account",
    description: "Multi-currency payment\nprocessing",
    rectangle: "/rectangle-3.svg",
  },
  {
    icon: "/image-6.webp",
    ellipse: "/ellipse-207.svg",
    title: "Payoneer VIP",
    description: "Instant global transfers",
    rectangle: "/rectangle-1.svg",
  },
  {
    icon: "/group-691314572.webp",
    ellipse: null,
    title: "9+ PayPal Reps",
    description: "Dedicated support on standby",
    rectangle: "/rectangle-4.svg",
  },
  {
    icon: "/group-691314572-1.png",
    ellipse: null,
    title: "24/7 Support",
    description: "WhatsApp for emergencies",
    rectangle: "/rectangle-2.svg",
  },
];

const ExperienceWrapperSection = (): JSX.Element => {

     const [showCalendly, setShowCalendly] = useState(false);
  
  return (
    <section className="relative w-full py-10 lg:py-20">
      <img
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover"
        alt="Background"
        src="/rectangle-24.svg"
      />

      <div className="relative w-full">
        <div className="absolute top-0 right-0 w-[455px] h-[455px] bg-[#9345ff33] rounded-full blur-[118px]" />

        <div className="relative flex flex-col items-center gap-14 mx-auto px-4">
          <header className="inline-flex flex-col items-center gap-5">
            <Badge
              variant="outline"
              className="h-auto px-[15px] py-1.5 bg-[#ffffff01] border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] rounded-[32px] relative overflow-hidden"
            >
              <span className="relative z-10 [font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
                Introducing
              </span>
              <img
                className="absolute top-0 left-0 w-[106px] h-8"
                alt="Badge decoration"
                src="/pseudo-mask-group-9.svg"
              />
            </Badge>
 
            <h2 className="text-5xl lg:text-[56px]  font-medium text-center  font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_26%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
              The SwiftNine
              <br />
              HK Fortress Package
            </h2>

          </header>

          <div className="flex flex-col gap-[25px] w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">

              {features.slice(0, 3).map((feature, index) => (
                <Card
                  key={index}
                  className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[75.37px] h-[290px]"
                >
                  <CardContent className="relative flex flex-col items-center gap-10 p-[11px] h-full text-center lg:items-start lg:text-left lg:justify-center">

                    <div className="relative w-[103.86px] h-[103.86px] flex justify-center items-center lg:items-start">
                      {feature.ellipse ? (
                        <>
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex w-[254px] h-[104px] justify-center">
                            <img
                              className="mt-[-34.1px] w-[175.51px] h-[202.98px]"
                              alt="Gradient background"
                              src={feature.ellipse}
                            />
                          </div>
                          <img
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] rounded-[30px] object-cover"
                            alt={feature.title}
                            src={feature.icon}
                          />
                        </>
                      ) : (
                        <img
                          className="relative w-[175.51px] h-[202.98px] mt-[-34.08px] ml-[-22.09px]"
                          alt={feature.title}
                          src={feature.icon}
                        />
                      )}
                    </div>


                    <div className="inline-flex flex-col items-center gap-3 lg:items-start pl-4">

                      <h3 className="w-[345.66px] [font-family:'Inter',Helvetica] font-medium text-white text-[28.6px] tracking-[0] leading-[35.1px]">
                        {feature.title}
                      </h3>
                      <p className="w-[345.66px] opacity-70 [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-md tracking-[0] leading-6 whitespace-pre-line">
                        {feature.description}
                      </p>
                    </div>

                    <img
                      className="absolute top-[168px] left-[-435px] w-[1125px] h-[555px] pointer-events-none"
                      alt="Decorative background"
                      src={feature.rectangle}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">

              {features.slice(3, 6).map((feature, index) => (
                <Card
                  key={index + 3}
                  className="bg-[#1d1c20] border-0 rounded-3xl overflow-hidden backdrop-blur-[75.37px] h-[290px]"
                >
                  <CardContent className="relative flex flex-col items-center  gap-10 p-[11px] h-full text-center lg:items-start lg:text-left lg:justify-center">

                    {/* Image wrapper */}
                    <div className="relative w-[170.86px] h-[100.86px] flex justify-center items-center lg:items-start">
                      {feature.ellipse ? (
                        <>
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex w-[254px] h-[104px] justify-center">
                            <img
                              className="mt-[-34.1px] w-[175.51px] h-[202.98px]"
                              alt="Gradient background"
                              src={feature.ellipse}
                            />
                          </div>
                          <img
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] rounded-[30px] object-cover"
                            alt={feature.title}
                            src={feature.icon}
                          />
                        </>
                      ) : (
                      <img
  className="mt-9 sm:mt-0 lg:mt-0 relative w-[170px] h-[130px] rounded-[30px] object-cover"
  alt={feature.title}
  src={feature.icon}
/>

                      )}
                    </div>

                    {/* Text content */}
                    <div className="inline-flex flex-col items-center gap-3 lg:items-start pl-4">
                      <h3 className="w-[345.66px] [font-family:'Inter',Helvetica] font-medium text-white text-[28.6px] tracking-[0] leading-[35.1px]">
                        {feature.title}
                      </h3>
                      <p className="w-[345.66px] opacity-70 [font-family:'Inter',Helvetica] text-[#ffffff] text-md tracking-[0] leading-6 whitespace-pre-line">
                        {feature.description}
                      </p>
                    </div>

                    {/* Background image */}
                    <img
                      className="absolute top-[164px] left-[-433px] w-[1123px] h-[542px] pointer-events-none"
                      alt="Decorative background"
                      src={feature.rectangle}
                    />
                  </CardContent>
                </Card>

              ))}
            </div>
          </div>
        </div>
      </div>
         <div className="flex flex-col justi sm:flex-row gap-3 mt-20 justify-center">
  <Button
            onClick={() => {
              // ✅ Google Analytics event (if gtag is available)
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "contact_button_click", {
                  event_category: "engagement",
                  event_label: "Claim HK Company",
                });
              }

              // ✅ Meta Pixel tracking (optional — if you use Facebook Pixel)
              if (typeof window !== "undefined" && (window as any).fbq) {
                (window as any).fbq("track", "Contact");
              }

              // ✅ Open WhatsApp link in a new tab
              window.open("https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions", "_blank");
            }}
            className="h-auto px-6 py-3 bg-[#6d05fe] hover:bg-[#6d05fe]/90 rounded-xl
             shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,
             inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]
             backdrop-blur-[6px] backdrop-brightness-[100%]
             [-webkit-backdrop-filter:blur(6px)_brightness(100%)]
             relative overflow-hidden"
          >
            <div className="absolute top-10 left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
            <span className="relative font-semibold text-base uppercase leading-7 tracking-[-0.32px] text-[#ffffff] [font-family:'Figtree',Helvetica]">
              Talk to us now ! 
            </span>
          </Button>
          <Button
          onClick={() => setShowCalendly(true)}
            className="h-auto px-6 py-3 bg-black  rounded-xl
             shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,
             inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]
             backdrop-blur-[6px] backdrop-brightness-[100%]
             [-webkit-backdrop-filter:blur(6px)_brightness(100%)]
             relative overflow-hidden border border-white " 
          >
            <div className="absolute top-10 left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
            <span className="relative font-semibold text-base uppercase leading-7 tracking-[-0.32px] text-[#ffffff] [font-family:'Figtree',Helvetica]">
              Schedule a Meeting!
            </span>
          </Button>
         </div>

           <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
                       <iframe
                         src="https://calendly.com/numair-swiftnine/30min"
                         width="100%"
                         height="850"
                         frameBorder="0"
                         allowFullScreen
                         className="rounded-b-xl"
                       ></iframe>
                     </Modal>
    </section>
  );
};
export default ExperienceWrapperSection