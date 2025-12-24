import { useEffect, useRef, useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import gsap from "gsap";
import { Modal } from "../../../../components/ui/Modal";
import Image from "next/image";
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
    const imagesToPreload = [
      "/bgse.webp",
      "/illustration.svg",
      "/Millustration.svg",
    ];
    const loadedImages: HTMLImageElement[] = [];

    imagesToPreload.forEach((src) => {
      if (typeof window !== "undefined") {
        const img = window.Image
          ? new window.Image()
          : document.createElement("img");
        img.src = src;
        loadedImages.push(img);
      }
    });

    return () => {
      // Cleanup references to allow GC
      loadedImages.length = 0;
    };
  }, []);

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
    <section className="flex flex-col w-full items-center gap-4 sm:gap-5 md:gap-[22px] px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 relative">
      <img
        className="absolute mt-[-290px] lg:top-[100px] left-0 w-full h-full sm:h-[600px] md:h-[800px] lg:h-[1054px] object-none"
        alt="Light"
        src="/Bg-Light.png"
        sizes="100vw"
      />

      <div
        ref={illustrationRef}
        className="relative w-full max-w-[400px] sm:max-w-[600px] md:max-w-[900px]  lg:max-w-[1200px] xl:max-w-[1400px] h-[180px] lg:h-[100%] mx-auto"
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

      <div className="relative flex flex-col items-center w-full gap-6 sm:gap-8 md:gap-10">
        <div className="relative flex flex-col items-center w-full gap-4 sm:gap-5 md:gap-6">
          <Badge className="inline-flex items-center justify-center gap-1.5 sm:gap-2 md:gap-2.5 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 bg-[#ffffff0f] rounded-[160px] border-0 hover:bg-[#ffffff0f] max-w-full">
            <div className="relative w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px] bg-[url(/ellipse-157.png)] bg-cover bg-[50%_50%] flex-shrink-0" />
            <span className="[font-family:'Inter',Helvetica] text-[#ffffff] text-[11.5px] sm:text-sm md:text-base text-center tracking-[-0.32px] leading-6 sm:leading-7 md:leading-8 font-normal">
              2500+ Stores Processing Millions Monthly Through Our HK Setups
            </span>
          </Badge>

          <div className="flex flex-col items-start w-full gap-4 sm:gap-5 md:gap-6">
            <div className="flex flex-col items-start w-full gap-3 sm:gap-4">
              <h1 className="w-full bg-[radial-gradient(27.97%_37.54%_at_48.78%_12.9%,#B171FF_0%,#FFF_100%)] bg-clip-text [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[47px] sm:text-[48px] md:text-[58px] lg:text-[68px] xl:text-[78px] text-center tracking-[-1.5px] sm:tracking-[-2px] md:tracking-[-2.5px] lg:tracking-[-3.12px] leading-[49px] sm:leading-[54px] md:leading-[66px] lg:leading-[78px] xl:leading-[90px]">
                <span className="font-bold tracking-[-1.2px] sm:tracking-[-1.8px] md:tracking-[-2.1px] lg:tracking-[-2.43px]">
                  Hong Kong&apos;s Most Secure
                  <br />
                </span>
                <span className="[font-family:'Inter',Helvetica] tracking-[-1.2px] sm:tracking-[-1.8px] md:tracking-[-2.1px] lg:tracking-[-2.43px]">
                  Payment Processing
                </span>
                <span className=" tracking-[-1.2px] [font-family:'Inter',Helvetica]  sm:tracking-[-1.8px] md:tracking-[-2.1px] lg:tracking-[-2.43px]">
                  {" "}
                  Setup
                </span>
              </h1>
            </div>
            <div className="mx-auto text-center px-2 sm:px-4">
              <p className="text-[#99A0AE] text-[14.5px] sm:text-base md:text-lg lg:text-xl xl:text-[22px] font-light ">
                Escape bans, frozen funds & random reviews from Stripe & other
                weak processors.
              </p>
              <p className="text-[rgba(109,5,254,1)] text-[14.5px] sm:text-base md:text-lg lg:text-xl xl:text-[22px] font-light mt-2">
                Thanks to our insiders, access Hong Kong PSP recognized for
                unmatched stability
              </p>
            </div>

            <div className="flex flex-col items-center w-full gap-2 sm:gap-3">
              <div className="flex flex-col sm:flex-row items-center justify-center w-full gap-2 sm:gap-3 md:gap-4">
                {featureBadges.slice(0, 2).map((badge, index) => (
                  <Badge
                    key={index}
                    className=" sm:w-auto h-auto w-auto sm:h-10 bg-[#29292a] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 hover:bg-[#1d1c20b2]"
                  >
                    <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-sm sm:text-base text-center tracking-[0] leading-5 sm:leading-6 flex-shrink-0">
                      ✓
                    </span>
                    <span className="opacity-90 [font-family:'Inter',Helvetica] font-normal text-zinc-50 text-[11.5px]  sm:text-sm md:text-base text-center tracking-[0] leading-5 sm:leading-6">
                      {badge.text}
                    </span>
                  </Badge>
                ))}
              </div>

              <Badge className="w-auto sm:w-auto h-auto sm:h-10 bg-[#29292a] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] border-0 hover:bg-[#1d1c20b2]">
                <span className="[font-family:'Inter',Helvetica] font-normal text-green-400 text-sm sm:text-base text-center tracking-[0] leading-5 sm:leading-6 flex-shrink-0">
                  ✓
                </span>
                <span className="[font-family:'Inter',Helvetica] font-normal text-zinc-50 text-xs sm:text-sm md:text-base text-center tracking-[0] leading-5 sm:leading-6">
                  {featureBadges[2].text}
                </span>
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start w-full gap-4 sm:gap-5">
          <div className="flex w-auto flex-col sm:flex-row items-center justify-center mx-auto lg:w-full gap-3">
            <Button
            
             onClick={() => {
                      // ✅ Google Analytics event (if gtag is available)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).gtag
                      ) {
                        (window as any).gtag("event", "contact_button_click", {
                          event_category: "engagement",
                          event_label: "Claim HK Company",
                        });
                      }

                      // ✅ Meta Pixel tracking (optional — if you use Facebook Pixel)
                      if (
                        typeof window !== "undefined" &&
                        (window as any).fbq
                      ) {
                        (window as any).fbq("track", "Contact");
                      }

                      // ✅ Open WhatsApp link in a new tab
                      window.open(
                        "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
                        "_blank"
                      );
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

              <span className="relative text-sm sm:text-base tracking-[-0.32px] leading-6 sm:leading-7">
                TALK TO A SPECIALIST NOW!
              </span>
            </Button>

            <Button
            
              onClick={() => setShowCalendly(true)}
              className="
    relative
    w-auto
    inline-flex items-center justify-center gap-2
    px-3 sm:px-7 py-2.5 sm:py-6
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

              <span className="relative text-sm sm:text-base tracking-[-0.32px] leading-6 sm:leading-7">
                BOOK A FREE CONSULTATION!
              </span>
            </Button>
          </div>

          <div className="flex flex-col items-center w-full px-2">
            <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-xs sm:text-sm text-center tracking-[0] leading-5">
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
