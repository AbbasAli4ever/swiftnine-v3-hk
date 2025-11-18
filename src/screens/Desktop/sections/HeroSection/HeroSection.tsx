import { useEffect, useRef, useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import gsap from "gsap";
import { Modal } from "../../../../components/ui/Modal";

const featureBadges = [
  { icon: "✓", text: "PayPal with 6% Dispute Rate" },
  { icon: "✓", text: "Airwallex + Payoneer" },
  { icon: "✓", text: "VIP Account Managers" },
];

 const HeroSection = (): JSX.Element => {
  const illustrationRef = useRef<HTMLImageElement>(null);
  const mobileIllustrationRef = useRef<HTMLImageElement>(null);
  const [showCalendly, setShowCalendly] = useState(false);

  useEffect(() => {
    const imagesToPreload = [
      "/bgse.webp",
      "/illustration.svg",
      "/Millustration.svg",
    ];
    const loadedImages: HTMLImageElement[] = [];

    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
      loadedImages.push(img);
    });

    return () => {
      // Cleanup references to allow GC
      loadedImages.length = 0;
    };
  }, []);

  useEffect(() => {
    const animate = (el: HTMLImageElement | null) => {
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
    <section className="relative flex flex-col items-center justify-center w-full gap-8 px-4 py-2 md:px-8 lg:px-0 md:py-7">
      {/* Background Light */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover opacity-70 blur-[40px] md:blur-[66px]"
        alt="Light"
        src="/bgse.webp"
        width={100} // set the actual width of your SVG
        height={100}
        loading="lazy"
      />

      {/* Floating Illustration */}
      <img
        ref={illustrationRef}
        className="hidden lg:block relative w-[100%] max-w-none sm:w-full sm:max-w-[1000px] md:max-w-[100%] h-auto object-contain mx-auto"
        alt="Illustration"
        src="/illustration.svg"
      />
      <img
        ref={mobileIllustrationRef}
        className="block lg:hidden relative w-[100%] max-w-none sm:w-full sm:max-w-[1000px] md:max-w-[100%] h-auto object-contain mx-auto"
        alt="MIllustration"
        src="/Millustration.svg"
        width={1200}
        height={800}
      />

      <div className="relative flex flex-col items-center w-full lg:gap-12 gap-5 max-w-7xl">
        {/* Top Badge */}
        <div className="flex flex-col items-center w-full gap-6 ">
          <Badge className="inline-flex items-center justify-center gap-2.5 px-2 sm:px-3 py-1.5 bg-[#382c4a] rounded-full h-auto text-center text-sm md:text-base hover:bg-[#ffffff0f]">
            {/* <div className="relative w-[54px] h-[30px] sm:w-[30px] sm:h-[30px]  bg-[#6c04fd4c] rounded-full overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-3 md:h-3 bg-[#6c04fd] rounded-md" />
            </div> */}
  <img
        className=" w-7 h-7 object-cover"
        alt="Background"
        src="/image-4.webp"
        width={100}
        height={100}
      />
            <span className="font-normal text-left lg:text-center text-white">
              2,000+ online stores processing millions monthly through our HK Setups
            </span>
          </Badge>

          {/* Headline + Description */}
          <div className="flex flex-col items-center w-full gap-5 px-2">
            <h1
              className="text-6xl sm:text-[48px] md:text-[64px] lg:text-[78px] md:leading-[80px] lg:leading-[90px] font-bold text-center tracking-tight bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "radial-gradient(50% 50% at 49% 13%, #b171ff 0%, #ffffff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              IS YOUR ECOM STORE <br />
              BANNED BY PAYPAL?
              <br />
              HELD BY STRIPE?
            </h1>

            <p className="text-center text-[#99a0ad] text-[16px] sm:text-lg md:text-xl leading-6 sm:leading-7 md:leading-[33px] px-2 max-w-2xl">
              Get Hong Kong Payment Processing Setup and HK company in 7 days
              <br />
              and scale your business without limits or bans ever.
            </p>

         {/* Feature Badges */}
<div className="flex flex-wrap justify-center   w-full gap-2 sm:gap-4">
  {featureBadges.map((badge, index) => (
    <Badge
      key={index}
      variant="secondary"
      className={`inline-flex font-normal items-center gap-2 py-1 px-2 md:px-3 md:py-2 bg-[#1d1c20b2] text-sm sm:text-base backdrop-blur-[2px] text-white
        ${index === 2 ? " justify-center sm:w-auto " : ""}
      `}
    >
      <span className="text-green-400">{badge.icon}</span>
      <span className="whitespace-nowrap text-[11px] sm:text-[16px]">{badge.text}</span>
    </Badge>
  ))}
</div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center w-full gap-4 px-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => {
                // ✅ Google Analytics example (safe check)
                if (typeof window !== "undefined" && (window as any).gtag) {
                  (window as any).gtag("event", "contact_button_click", {
                    event_category: "engagement",
                    event_label: "Claim HK Company",
                  });
                }

                // ✅ Meta Pixel example (optional)
                if (typeof window !== "undefined" && (window as any).fbq) {
                  (window as any).fbq("track", "Contact");
                }

                // ✅ Open WhatsApp chat
                window.open(
                  "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions",
                  "_blank"
                );
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#6d05fe]
             rounded-lg text-white text-sm sm:text-base font-semibold relative
             overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,
             inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3]
             hover:bg-[#6d05fe] backdrop-blur-[6px]"
            >
              <div className="absolute top-10 left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
              <span className="relative z-10 uppercase">talk to a specialist now !</span>
            </Button>
            <Button
              onClick={() => setShowCalendly(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-black
             rounded-lg text-white text-sm sm:text-base font-semibold relative
             overflow-hidden shadow-[inset_0px_0px_22px_#f2f2f280,inset_0px_0px_0px_1px_#999999,
             inset_-2px_-2px_1px_-2px_#b3b3b3,inset_2px_2px_1px_-2px_#b3b3b3] border border-white
             backdrop-blur-[6px]"
            >
              <div className="absolute top-10 left-1 w-[326px] h-20 bg-[#d9d9d9] rounded-[163px/40px] blur-[27px]" />
              <span className="relative z-10 uppercase">
                book a free consultation!
              </span>
            </Button>
          </div>

          <p className="px-2 text-sm leading-5 text-center text-zinc-400">
            🔒 Secure Setup • 💳 Card or Bank Transfer • ⚡ 7-Day Delivery
          </p>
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
export default  HeroSection