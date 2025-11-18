import { useEffect, useRef, useState } from "react";

import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import gsap from "gsap";
import TestimonialCard from "../../../../components/ui/TestimonialCard";
import { testimonials } from "../../../../data/testimonials";
import { videoTestimonials } from "../../../../data/testimonials";
const MainSection = (): JSX.Element => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const videos = videoTestimonials;
  const [currentIndex, setCurrentIndex] = useState(0);
  // 👇 Type hint for the video element
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const toggleMute = (index: number) => {
    videoTestimonials[index].muted = !videoTestimonials[index].muted;
    const vid = videoRefs.current[index];
    if (vid) vid.muted = videoTestimonials[index].muted;
    // trigger re-render
    setCurrentIndex((prev) => prev);
  };
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]); // only handle new video load

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  // Horizontal GSAP scroller for testimonials
  useEffect(() => {
    const row = row1Ref.current;
    if (!row) return;

    let totalWidth = row.scrollWidth / 2; // because we duplicated items

    gsap.set(row, { x: 0 });

    const tl = gsap.to(row, {
      x: -totalWidth,
      duration: 40, // speed (lower = faster)
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((value) => {
          const v = parseFloat(value);
          return v <= -totalWidth ? v + totalWidth : v;
        }),
      },
    });

    // Pause on hover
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
      {/* Heading */}
      <div className="relative w-full max-w-[1440px] text-center">
        <Badge className="bg-[#100e15] mb-4 mx-auto flex justify-center w-fit rounded-[32px] border border-solid border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] px-[15px] py-[5px]">
          <span className="font-medium text-[#ffffff66] text-sm">
            Wall of love
          </span>
        </Badge>

        <h2 className="text-4xl sm:text-[56px] leading-[60px] font-medium text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
          Our Clients Come
          <br />
          First, Always
        </h2>

        <p className="text-[#efedfdb2] mt-4 text-[14px] sm:text-base max-w-[600px] mx-auto">
          We take pride in the moment our clients become our friends.
        </p>
      </div>

      {/* ====================== TOP 3 VIDEO CARDS ====================== */}
      <div className="relative w-full max-w-[1216px]">
        {/* Arrows - Desktop */}
        <button
          onClick={prevVideo}
          className="hidden sm:flex absolute left-[-50px] top-1/2 -translate-y-1/2 z-20
      bg-white/15 hover:bg-white/25 backdrop-blur-md text-white
      w-12 h-12 rounded-full justify-center items-center"
        >
          ◀
        </button>

        <button
          onClick={nextVideo}
          className="hidden sm:flex absolute right-[-50px] top-1/2 -translate-y-1/2 z-20
      bg-white/15 hover:bg-white/25 backdrop-blur-md text-white
      w-12 h-12 rounded-full justify-center items-center"
        >
          ▶
        </button>

        {/* Arrows - Mobile (inside the grid) */}
        <div className="flex sm:hidden w-full justify-between px-4 mb-3">
          <button
            onClick={prevVideo}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white
        w-10 h-10 rounded-full flex justify-center items-center"
          >
            ◀
          </button>

          <button
            onClick={nextVideo}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white
        w-10 h-10 rounded-full flex justify-center items-center"
          >
            ▶
          </button>
        </div>

        {/* VIDEO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoTestimonials
            .slice(currentIndex, currentIndex + 3)
            .map((vid, i) => (
              <Card
                key={i}
                className="relative w-full h-[480px] bg-[#15151a] rounded-[20px] overflow-hidden"
              >
                <CardContent className="relative w-full h-full p-0">
                  <video
                    ref={(el) => (videoRefs.current[i] = el)}
                    className="absolute inset-0 w-full h-full object-cover rounded-[20px]"
                    src={vid.video}
                    autoPlay
                    loop
                    muted={vid.muted}
                    playsInline
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                  <button
                    onClick={() => toggleMute(currentIndex + i)}
                    className="absolute top-4 right-4 z-20 bg-white/20 backdrop-blur-md text-white rounded-full w-10 h-10 flex items-center justify-center"
                  >
                    <img
                      src={vid.muted ? "/mute.png" : "/unmute.png"}
                      className="w-5 h-5"
                    />
                  </button>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* ====================== BOTTOM HORIZONTAL TESTIMONIAL LOOP ====================== */}
      <div
        ref={wrapperRef}
        className="relative w-full max-w-[1216px] h-[260px] overflow-hidden "
      >
        <div
          ref={row1Ref}
          className="flex flex-row items-center gap-6 w-max absolute left-0 top-0"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`t1-${index}`}
              stars={testimonial.stars}
              text={testimonial.text}
              name={testimonial.name}
              handle={testimonial.handle}
            />
          ))}

          {/* Duplicate for infinite loop */}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`t2-${index}`}
              stars={testimonial.stars}
              text={testimonial.text}
              name={testimonial.name}
              handle={testimonial.handle}
            />
          ))}
        </div>

        {/* LEFT & RIGHT GRADIENT MASKS */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black" />
      </div>
    </section>
  );
};
export default MainSection;
