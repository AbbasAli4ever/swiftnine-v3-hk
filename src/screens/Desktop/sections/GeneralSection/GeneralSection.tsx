import { useEffect, useRef, useState } from "react";

import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import gsap from "gsap";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import { testimonials, videoTestimonials } from "../../../../data/testimonials";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import TestimonialCard from "../../../../components/ui/TestimonialCard";

export const GeneralSection = () => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const swiperSectionRef = useRef<HTMLDivElement>(null);

  // Videos
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [mutedStates, setMutedStates] = useState(
    videoTestimonials.map((vid) => vid.muted)
  );

  // Swipe hint GIF visibility (mobile only)
  const [showSwipeHint, setShowSwipeHint] = useState(false);

  const toggleMute = (index: number) => {
    const currentlyMuted = mutedStates[index];

    // Create new states: unmute clicked video, mute all others
    const newMutedStates = mutedStates.map((_, i) => {
      if (i === index) {
        return !currentlyMuted; // Toggle the clicked video
      } else {
        return true; // Mute all other videos
      }
    });

    setMutedStates(newMutedStates);

    // Update all video elements
    videoRefs.current.forEach((vid, i) => {
      if (vid) vid.muted = newMutedStates[i];
    });
  };

  // Show swipe hint 3 seconds after entering swiper section, hide after 5 more seconds
  useEffect(() => {
    const swiperSection = swiperSectionRef.current;
    if (!swiperSection) return;

    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Wait 3 seconds before showing the hint
            showTimer = setTimeout(() => {
              setShowSwipeHint(true);

              // Hide after 5 more seconds
              hideTimer = setTimeout(() => {
                setShowSwipeHint(false);
              }, 5000);
            }, 3000);

            // Stop observing after first trigger
            observer.unobserve(swiperSection);
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the section is visible
      }
    );

    observer.observe(swiperSection);

    return () => {
      observer.disconnect();
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  // ========== GSAP SCROLLER ==========
  useEffect(() => {
    const row = row1Ref.current;
    if (!row) return;

    let totalWidth = row.scrollWidth / 2;

    gsap.set(row, { x: 0 });

    const tl = gsap.to(row, {
      x: -totalWidth,
      duration: 40,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((value) => {
          const v = parseFloat(value);
          return v <= -totalWidth ? v + totalWidth : v;
        }),
      },
    });

    const wrapper = wrapperRef.current;
    const slowDown = () => tl.timeScale(0.2);
    const speedUp = () => tl.timeScale(1);

    wrapper?.addEventListener("mouseenter", slowDown);
    wrapper?.addEventListener("mouseleave", speedUp);

    return () => {
      wrapper?.removeEventListener("mouseenter", slowDown);
      wrapper?.removeEventListener("mouseleave", speedUp);
      tl.kill();
    };
  }, []);

  return (
    <section className="flex flex-col w-full items-center gap-[50px] py-10 px-4 sm:px-0 relative mt-5 lg:mt-20">
      {/* ====================== HEADING ====================== */}
      <div className="relative w-full max-w-[1440px] text-center">
        <Badge className="bg-[#100e15] mb-4 mx-auto flex justify-center w-fit rounded-[32px] border border-solid border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] px-[15px] py-[5px]">
          <span className="font-medium text-[#ffff] text-sm">
            Wall of love
          </span>
        </Badge>

        <h2 className="font-bold text-[26px] leading-[34px]  sm:text-[56px] sm:leading-[48px] md:leading-[58px] lg:leading-[67.2px] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
          Our Clients Come
          <br />
          First, {" "}
          
         
              <span className="[font-family:'Inter',Helvetica]">
                Always
              </span> 
        </h2>

        <p className="text-[#efedfdb2] mt-4 text-[14px] sm:text-base max-w-[600px] mx-auto">
          We take pride in the moment our clients become our friends.
        </p>
      </div>

      {/* ====================== VIDEO SWIPER ====================== */}
      <div
        ref={swiperSectionRef}
        className="relative w-full max-w-[1216px] px-0 lg:px-2"
      >
        {/* Swipe Hint GIF - Mobile Only */}
        {showSwipeHint && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] sm:hidden pointer-events-none">
            <Image
              src="/videos/swipeleftgif.gif"
              alt="Swipe left hint"
              className="w-24 h-24 drop-shadow-2xl"
              width={96}
              height={96}
              unoptimized
            />
          </div>
        )}

        {/* Swiper Component */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".nextBtn",
            prevEl: ".prevBtn",
          }}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {videoTestimonials.map((vid, index) => (
            <SwiperSlide key={index}>
              <Card className="relative w-full h-[480px] bg-[#171717] rounded-[20px] border-[15px] border-[#171717] overflow-hidden">
                <CardContent className="relative w-full h-full p-0 rounded-[20px]">
                  {/* VIDEO */}
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    className="absolute inset-0 object-cover w-full h-full rounded-[20px]"
                    src={vid.video}
                    autoPlay
                    loop
                    muted={mutedStates[index]}
                    playsInline
                  />

                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 rounded-[20px] to-transparent" />

                  {/* Mute Button */}
                  <button
                    onClick={() => toggleMute(index)}
                    className="absolute z-20 flex items-center justify-center w-10 h-10 text-white rounded-full top-4 right-4 bg-white/20 backdrop-blur-md"
                  >
                    <Image
                      src={mutedStates[index] ? "/mute.png" : "/unmute.png"}
                      className="w-5 h-5"
                      alt={mutedStates[index] ? "Muted" : "Unmuted"}
                      width={20}
                      height={20}
                    />
                  </button>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button className="prevBtn hidden sm:flex absolute left-[-50px] top-1/2 -translate-y-1/2 z-[60] bg-white/15 hover:bg-white/25 backdrop-blur-md text-white  rounded-full items-center justify-center">
          <Image
            src="/left-arrow.png"
            alt="Previous"
            className="w-10 h-10 object-contain"
            width={60}
            height={60}
          />
        </button>

        <button className="nextBtn hidden sm:flex absolute right-[-50px] top-1/2 -translate-y-1/2 z-[60] bg-white/15 hover:bg-white/25 backdrop-blur-md text-white rounded-full items-center justify-center">
          <Image
            src="/right-arrow.png"
            alt="Next"
            className="w-10 h-10 object-contain"
            width={60}
            height={60}
          />
        </button>
      </div>

      {/* ====================== BOTTOM SCROLLER ====================== */}
      <div
        ref={wrapperRef}
        className="relative w-full max-w-[1216px] h-[330px] lg:h-[300px] overflow-hidden"
      >
        <div
          ref={row1Ref}
          className="absolute top-0 left-0 flex flex-row items-center gap-6 w-max"
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={`t1-${i}`} {...t} />
          ))}

          {testimonials.map((t, i) => (
            <TestimonialCard key={`t2-${i}`} {...t} />
          ))}
        </div>

        {/* Gradient Masks */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>
    </section>
  );
};
