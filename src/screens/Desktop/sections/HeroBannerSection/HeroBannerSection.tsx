"use client";
import { useEffect, useRef, useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import gsap from "gsap";
import { Modal } from "../../../../components/ui/Modal";
import Image from "next/image";
import { handleWhatsAppClick } from "@/lib/whatsappClick";
const featureBadges = [
  {
    text: "Insider‑backed Hong Kong setup",
  },
  {
    text: "Verified HK PayPal – world's most stable",
  },
  {
    text: "Proven structure trusted by 7 figures businesses",
  },
];

export const HeroBannerSection = () => {
  const [showCalendly, setShowCalendly] = useState(false);
  const illustrationRef = useRef<HTMLDivElement>(null);
  const mobileIllustrationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animate = (el: HTMLElement | null) => {
      if (!el) return;

      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.95, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      gsap.to(el, {
        y: -10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 3,
      });
    };

    animate(illustrationRef.current);
    animate(mobileIllustrationRef.current);
  }, []);
  return (
    <section className="flex flex-col w-full items-center gap-2 sm:gap-3 md:gap-4 px-4 sm:px-6 md:px-8 lg:px-0 py-4 sm:py-6 md:py-8 relative min-h-screen max-h-screen overflow-hidden justify-center">
      <Image
        src="/Light.svg" // 👈 convert to WebP (see next step)
        alt="Light background"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="absolute lg:mt-[-50px] mt-[-290px]  left-0 object-cover"
      />

      <div
        ref={illustrationRef}
        className="relative w-full max-w-[350px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[900px] xl:max-w-[1100px] h-[120px] sm:h-[140px] md:h-[160px] lg:h-[180px] mx-auto"
      >
        <Image
          className="w-full h-full object-contain"
          alt="Illustration"
          src="/nillus.svg"
          width={1400}
          height={800}
          priority
        />
      </div>

      {/* <img
        ref={mobileIllustrationRef}
        className="block lg:hidden relative w-[100%] max-w-none sm:w-full sm:max-w-[1000px] md:max-w-[100%] h-auto object-contain mx-auto"
        alt="MIllustration"
        src="/Millustration.svg"
        width={1200}
        height={800}
      /> */}

      <div className="relative flex flex-col items-center w-full gap-4 sm:gap-5 md:gap-6">
        <div className="relative flex flex-col items-center w-full gap-3 sm:gap-4 md:gap-5">
          <Badge className="inline-flex items-center justify-center gap-1.5 sm:gap-2 md:gap-2.5 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 bg-[#ffffff0f] rounded-[160px] border-0 hover:bg-[#ffffff0f] max-w-full">
            <div className="relative w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] md:w-[24px] md:h-[24px] bg-[url(/ellipse-157.webp)] bg-cover bg-[50%_50%] flex-shrink-0" />
            <span className="[font-family:'Inter',Helvetica] text-[#ffffff] text-[10px] sm:text-xs md:text-sm text-center tracking-[-0.32px] leading-5 sm:leading-6 md:leading-7 font-normal">
              2500+ Stores Processing Millions Monthly Through Our HK Setups
            </span>
          </Badge>

          <div className="flex flex-col items-start w-full gap-3 sm:gap-4 md:gap-5">
            <div className="flex flex-col items-start w-full gap-2 sm:gap-3">
              <h1 className="w-full bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[27px] sm:text-[42px] md:text-[50px] lg:text-[58px] xl:text-[66px] text-center tracking-[-1.2px] sm:tracking-[-1.6px] md:tracking-[-2px] lg:tracking-[-2.5px] leading-[33px] sm:leading-[46px] md:leading-[56px] lg:leading-[66px] xl:leading-[76px]">
                <span className="font-bold tracking-[-1px] sm:tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.2px]">
                  Hong Kong&apos;s Most Secure
                  <br />
                </span>
                <span className="[font-family:'Inter',Helvetica] tracking-[-1px] sm:tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.2px]">
                  Payment Processing
                </span>
                <span className=" tracking-[-1px] [font-family:'Inter',Helvetica] sm:tracking-[-1.4px] md:tracking-[-1.8px] lg:tracking-[-2.2px]">
                  {" "}
                  Setup
                </span>
              </h1>
            </div>
            <div className="mx-auto text-center px-2 sm:px-4">
              <p className="text-[#99A0AE] text-[13px] sm:text-sm md:text-base lg:text-lg xl:text-xl font-light ">
                Escape bans, frozen funds & random reviews from Stripe & other
                weak processors.
              </p>
              <p className="text-[rgba(109,5,254,1)] text-[13px] sm:text-sm md:text-base lg:text-lg xl:text-xl font-light mt-1">
                Thanks to our insiders, access Hong Kong PSP recognized for
                unmatched stability
              </p>
            </div>

            <div className="flex flex-col items-center w-full gap-1.5 sm:gap-2">
              <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-1.5 sm:gap-2 md:gap-3">
                {featureBadges.slice(0, 2).map((badge, index) => (
                  <Badge
                    key={index}
                    className=" sm:w-auto h-auto w-auto sm:h-9 bg-[#29292a] inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 "
                  >
                    <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-xs sm:text-sm text-center tracking-[0] leading-4 sm:leading-5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-[10px] sm:text-xs md:text-sm text-center tracking-[0] leading-4 sm:leading-5">
                      {badge.text}
                    </span>
                  </Badge>
                ))}
              </div>

              <Badge className="w-auto sm:w-auto h-auto sm:h-9 bg-[#29292a] inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 ">
                <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-xs sm:text-sm text-center tracking-[0] leading-4 sm:leading-5 flex-shrink-0">
                  ✓
                </span>
                <span className="[font-family:'Inter',Helvetica] font-normal text-zinc-50 text-[10px] sm:text-xs md:text-sm text-center tracking-[0] leading-4 sm:leading-5">
                  {featureBadges[2].text}
                </span>
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start w-full gap-3 sm:gap-4">
          <div className="flex w-auto flex-row items-center justify-center mx-auto lg:w-full gap-2 sm:gap-3">
            <a
            href="#"
  onClick={(e) => {
    e.preventDefault();
    handleWhatsAppClick("Start HK PSP Setup");
  }}
   target="_blank"
              rel="noopener noreferrer"
              className="
    relative
    w-auto h-auto
    inline-flex items-center justify-center gap-2
    px-3 py-1.5 sm:px-6 sm:py-4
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
  "
            >
              {/* Shine Effect */}
              <span className="absolute inset-0 overflow-hidden">
                <span
                  className="
        absolute
        -left-full top-0
        h-full w-full
        bg-gradient-to-r
        from-transparent via-white/30 to-transparent
        opacity-0
        transition-all duration-700
        hover:opacity-100 hover:left-full
      "
                />
              </span>

              <span className="uppercase relative text-[9px] sm:text-sm tracking-[-0.32px] leading-5 sm:leading-6">
               TALK TO A SPECIALIST NOW!
              </span>
            </a>

            <Button
              onClick={() => setShowCalendly(true)}
              className="
    relative
    w-auto h-auto
    inline-flex items-center justify-center gap-2
    px-3 py-1.5 sm:px-6 sm:py-4
    rounded-xl
    bg-[#212121]
    text-white
    font-bold
    overflow-hidden

    shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]

    transition-all duration-300 ease-out
    hover:scale-[1.03]
    hover:-translate-y-1
    hover:bg-gradient-to-r hover:from-[#2a2a2a] hover:to-[#121212]
    hover:shadow-[0_12px_30px_rgba(0,0,0,0.65)]
    active:scale-[0.98]
  "
            >
              {/* Shine Effect */}
              <span className="absolute inset-0 overflow-hidden">
                <span
                  className="
        absolute
        -left-full top-0
        h-full w-full
        bg-gradient-to-r
        from-transparent via-white/20 to-transparent
        opacity-0
        transition-all duration-700
        hover:opacity-100 hover:left-full
      "
                />
              </span>

              <span className="relative text-[9px] sm:text-sm tracking-[-0.32px] leading-5 sm:leading-6">
                BOOK A FREE CONSULTATION!
              </span>
            </Button>
          </div>

          <div className="flex flex-col items-center w-full px-2">
            <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-[10px] sm:text-xs text-center tracking-[0] leading-4">
              🔒 Secure Setup&nbsp;&nbsp;•&nbsp;&nbsp; 💳&nbsp;&nbsp;Card or
              Bank Transfer&nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp; ⚡ 7-Day
              Delivery
            </p>
          </div>
        </div>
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
