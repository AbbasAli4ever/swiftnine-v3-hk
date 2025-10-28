import { useEffect, useRef, useState } from "react";

import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import gsap from "gsap";
import TestimonialCard from "../../../../components/ui/TestimonialCard";
import { Button } from "../../../../components/ui/button";
import { Modal } from "../../../../components/ui/Modal";

const testimonials = [
  {
    stars: "/container.svg",
    text: "Working with SwiftNine Limited has been absolutely amazing! They handled our HK setup professionally from start to finish. ",
    avatar: "/profile.png",
    name: "João Sapinho",
    handle: "@JoaoSapinho",
    mask: "/pseudo-mask-group-1.svg",
  },
  {
    stars: "/container.svg",
    text: "Had a really great experience with SwiftNine! Great service and would recommend to my friends and family.",
    avatar: "/image-2.png",
    name: "Alika Gestopa",
    handle: "@AlikaGestopa",
    mask: "/pseudo-mask-group-2.svg",
  },
  {
    stars: "/container.svg",
    text: "The perfect partner for all e-commerce solutions. Especially when it comes to Hong Kong setups, Swiftnine offers the best and most affordable service in the area. A big thank you to Swiftnine; I can only recommend them to everyone and would gladly use them again!",
    avatar: "/image-10.png",
    name: "Selavine",
    handle: "@Selavine",
    mask: "/pseudo-mask-group-10.svg",
  },
  {
    stars: "/container.svg",
    text: "SWIFTNINE is absolutely outstanding! 🌟🌟🌟 Their assistance was incredibly helpful, and I couldn’t be more satisfied.  🤝🙂",
    avatar: "/image-3.png",
    name: "Monette Huan",
    handle: "@MonetteHuan",
    mask: "/pseudo-mask-group-3.svg",
  },
  {
    stars: "/container.svg",
    text: "Topnotch service! Fast response with fast delivery. The support is amazing as well, I had no issues or anything during the process! I highly recommend it!",
    avatar: "/image-4.png",
    name: "Selim Onbekend",
    handle: "@SelimOnbekend",
    mask: "/pseudo-mask-group-4.svg",
  },
  {
    stars: "/container.svg",
    text: "Working with SwiftNine Limited was an absolute pleasure. They handled our Hong Kong company setup professionally from start to finish. Every step — from documentation to communication with local authorities — was smooth, fast, and transparent.",
    avatar: "/image-1.png",
    name: "Davidsantoos YT",
    handle: "@Davidsantoos",
    mask: "/pseudo-mask-group-5.svg",
  },
  {
    stars: "/container.svg",
    text: "I had an amazing experience with SwiftNine Limited – their service is absolutely outstanding. They helped me set up a Hong Kong company (HKA), open a bank account, and navigate the whole process with impressive speed and efficiency. Compared to other providers, their pricing is unbeatable – it's honestly a no-brainer. ",
    avatar: "/image-5.png",
    name: "gli mea",
    handle: "@GliMea",
    mask: "/pseudo-mask-group-6.svg",
  },
  {
    stars: "/container.svg",
    text: "Absolutely excellent service from start to finish! I was assisted with the setup of both my Hong Kong company and my US LLC, and the entire process was handled with remarkable efficiency and professionalism. A huge thank you to Ali, Zain, and Aleet for their responsiveness, clarity, and constant support. ",
    avatar: "/image-7.png",
    name: "Hugo Buil",
    handle: "@Hugo",
    mask: "/pseudo-mask-group-8.svg",
  },
  {
    stars: "/container.svg",
    text: "I had a great experience opening my company in Hong Kong with this agency. The process took some time, but throughout it all, they were consistently attentive, transparent, and informative. Every step was clearly explained, and they were always available to answer my questions. I truly felt supported from start to finish. ",
    avatar: "/image-9.png",
    name: "David Sousa",
    handle: "@DavidSousa",
    mask: "/pseudo-mask-group-9.svg",
  },
  {
    stars: "/container.svg",
    text: "Hey Ali, just wanted to thank you properly for all the support you gave me in setting up my HK company. From start to finish, the process was way smoother than I expected — and that’s 100% thanks to you. You were super clear, always available to answer my questions, and really made everything feel straightforward. ",
    avatar: "/profile.png",
    name: "Gonçalo Ferreira",
    handle: "@Goncalo",
    mask: "/pseudo-mask-group-7.svg",
  },
];

export const MainSection = (): JSX.Element => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
   const [showCalendly, setShowCalendly] = useState(false);
  
  const videoTestimonials = [
    {
      video: "/videos/Bravo1.mp4",
      name: "Bravo",
      handle: "@Bravo",
      avatar: "/avt2.png",
    },

    {
      video: "/videos/Eren2.mp4",
      name: "Eren",
      handle: "@Eren",
      avatar: "/avt4.png",
    },
    {
      video: "/videos/GoncaloFerreira.mp4",
      name: "Goncalo Ferreira",
      handle: "@GoncaloFerreira",
      avatar: "/image-9.png",
    },
    {
      video: "/videos/Kashif.mp4",
      name: "Kashif",
      handle: "@Kashif",
      avatar: "/avt3.png",
    },
    {
      video: "/videos/Lloyd.mp4",
      name: "Lloyd",
      handle: "@Lloyd",
      avatar: "/avt5.png",
    },
    {
      video: "/videos/Marco.mp4",
      name: "Marco",
      handle: "@Marco",
      avatar: "/avt1.png",
    },
  ];
  const videos = videoTestimonials;

  const [currentIndex, setCurrentIndex] = useState(0);

  // 👇 Type hint for the video element
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      // safely call .load() and .play()
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // ignore autoplay blocking
      });
    }
  }, [currentIndex]);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  useEffect(() => {
    const wrapper = wrapperRef.current!;
    const row1 = row1Ref.current!;
    const row2 = row2Ref.current!;

    if (!wrapper || !row1 || !row2) return;

    let tl1: gsap.core.Tween;
    let tl2: gsap.core.Tween;

    const setupAnimation = () => {
      tl1?.kill();
      tl2?.kill();

      const totalHeight = row1.scrollHeight;

      // Reset starting positions
      gsap.set(row1, { y: 0 });
      gsap.set(row2, { y: -totalHeight });

      // Row 1 moves upward
      tl1 = gsap.to(row1, {
        y: -totalHeight,
        duration: 65, // slower = smoother
        backgroundColor: "transparent",
        ease: "none",
        repeat: -1,
        modifiers: {
          y: gsap.utils.unitize((y) => {
            const val = parseFloat(y);
            return val <= -totalHeight ? val + totalHeight * 2 : val;
          }),
        },
      });

      // Row 2 moves downward
      tl2 = gsap.to(row2, {
        y: totalHeight,
        duration: 65,
        backgroundColor: "transparent",
        ease: "none",
        repeat: -1,
        modifiers: {
          y: gsap.utils.unitize((y) => {
            const val = parseFloat(y);
            return val >= totalHeight ? val - totalHeight * 2 : val;
          }),
        },
      });

      // 🐢 Hover slow motion
      const slowDown = () => {
        tl1.timeScale(0.2);
        tl2.timeScale(0.2);
      };
      const speedUp = () => {
        tl1.timeScale(0.4);
        tl2.timeScale(0.4);
      };

      wrapper.addEventListener("mouseenter", slowDown);
      wrapper.addEventListener("mouseleave", speedUp);

      return () => {
        wrapper.removeEventListener("mouseenter", slowDown);
        wrapper.removeEventListener("mouseleave", speedUp);
      };
    };

    const cleanup = setupAnimation();

    // Responsive resize
    const handleResize = () => setupAnimation();
    window.addEventListener("resize", handleResize);

    return () => {
      cleanup?.();
      window.removeEventListener("resize", handleResize);
      tl1?.kill();
      tl2?.kill();
    };
  }, []);

  return (
    <section className="flex flex-col w-full items-center gap-[30px] pt-[3px] pb-[72px] px-4 sm:px-0 relative mt-20 mb-20">
      <div className="relative w-full max-w-[1440px]  h-[261px] z-[1]">
        <Badge className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#ffffff01] rounded-[32px] border border-solid border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] px-[15px] py-[5px] h-auto">
          <span className="[font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
            Wall of love
          </span>
          <img
            className="absolute top-0 left-0 w-[106px] h-8"
            alt="Pseudo mask group"
            src="/pseudo-mask-group-6.svg"
          />
        </Badge>

        <h2 className="absolute top-14 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-[22px] leading-[30px] sm:text-[56px] sm:leading-[64px] font-medium text-center tracking-[0] font-['Roboto'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
          Our Clients Come
          <br />
          First, Always
        </h2>

        <p className="absolute top-[200px] left-1/2 -translate-x-1/2 text-[14px] leading-[22px] sm:text-base sm:leading-6 w-[90%] sm:w-auto [font-family:'Inter',Helvetica] font-normal text-[#efedfdb2] text-center tracking-[0] whitespace-normal">
          We take pride in the moment our clients become our friends.
        </p>
      </div>

      <div className="inline-flex flex-col sm:flex-row items-start  gap-[21.9px] relative flex-[0_0_auto] z-0 w-full max-w-[1216px]">
        <Card className="relative w-full sm:w-[387.73px] h-[578.4px] bg-[#15151a] rounded-[21.9px] border-0 overflow-hidden flex-shrink-0">
          <CardContent className="relative w-full h-full p-0">
            {/* Video */}
            <video
              ref={videoRef}
              className="absolute left-[15px] bottom-[15px] w-[calc(100%-30px)] sm:w-[359px] h-[549px] rounded-[21.9px] object-cover"
              src={videos[currentIndex].video}
              controls={false}
              autoPlay
              muted
              loop
            />

            {/* Gradient Overlay */}
            <div className="absolute left-[15px] bottom-3.5 w-[calc(100%-30px)] sm:w-[359px] h-[549px] rounded-[17.9px] bg-[linear-gradient(180deg,rgba(102,102,102,0)_0%,rgba(0,0,0,1)_100%)]" />

            {/* Bottom content: Avatar + Arrows */}
            <div className="absolute left-[29px] bottom-[31px] w-[calc(100%-58px)] flex items-center justify-between">
              {/* Left side: user info */}
              <div className="flex items-center gap-[14.6px]">
                <img
                  className="w-[40.14px] h-[40.14px] rounded-full"
                  alt={videos[currentIndex].name}
                  src={videos[currentIndex].avatar}
                />
                <div className="flex flex-col">
                  <div className="font-medium text-[#f4f0ff] text-[14.6px] leading-[21.9px] font-inter">
                    {videos[currentIndex].name}
                  </div>
                  <div className="text-[#efedfd99] text-[12.8px] leading-[18.2px] font-inter">
                    {videos[currentIndex].handle}
                  </div>
                </div>
              </div>

              {/* Right side: arrow buttons */}
              <div className="flex items-center ">
                <button
                  onClick={prevVideo}
                  aria-label="Previous video"
                  className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] flex items-center justify-center"
                >
                  <img
                    className="object-contain w-full h-full"
                    alt="arrow left"
                    src="/arrow-left.png"
                  />
                </button>

                <button
                  onClick={nextVideo}
                  aria-label="Next video"
                  className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] flex items-center justify-center"
                >
                  <img
                    className="object-contain w-full h-full"
                    alt="arrow right"
                    src="/arrow-right.png"
                  />
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div
          ref={wrapperRef}
          className="relative w-full max-w-full h-[70vh] sm:h-[580px] overflow-hidden flex-shrink-0 mx-auto"
        >
          <div className="absolute top-0 left-0 w-full h-full flex gap-4 sm:gap-[21.9px]">
            {/* Row 1 (moves upward) */}
            <div ref={row1Ref} className="flex flex-col gap-2">
              {testimonials.map((testimonial, index) => (
                <div
                  key={`row1-${index}`}
                  className="flex justify-center w-full"
                >
                  <TestimonialCard
                    stars={testimonial.stars}
                    text={testimonial.text}
                    name={testimonial.name}
                    handle={testimonial.handle}
                    mask={testimonial.mask}
                  />
                </div>
              ))}
            </div>

            {/* Row 2 (moves downward) */}
            <div ref={row2Ref} className="flex flex-col gap-2">
              {testimonials.map((testimonial, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex justify-center w-full"
                >
                  <TestimonialCard
                    stars={testimonial.stars}
                    text={testimonial.text}
                    name={testimonial.name}
                    handle={testimonial.handle}
                    mask={testimonial.mask}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute w-full h-full top-0 left-0 bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0.5)_17%,rgba(3,0,20,0)_33%,rgba(3,0,20,0)_50%,rgba(3,0,20,0)_67%,rgba(0,0,0,0.5)_83%,rgba(0,0,0,1)_100%)] pointer-events-none" />
        </div>
      </div>

           <div className="flex flex-col sm:flex-row gap-3 mt-20">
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
              window.open("https://wa.me/447848102776", "_blank");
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
              Contact Sales Team Now!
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
                         height="550"
                         frameBorder="0"
                         allowFullScreen
                         className="rounded-b-xl"
                       ></iframe>
                     </Modal>
    </section>
  );
};
