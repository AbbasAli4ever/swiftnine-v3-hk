import React, { useEffect, useRef } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";
import gsap from "gsap";

const testimonials = [
  {
    stars: "/container.svg",
    text: "I genuinely appreciate your professionalism and how quickly everything got sorted. It's rare to find someone so reliable when dealing with international setups like this, so credit where it's due. I'll definitely recommend your service to anyone who needs it! Thanks again for everything!",
    avatar: "/image.png",
    name: "Goncalo Ferreira",
    handle: "@Goncalo",
    mask: "/pseudo-mask-group-3.svg",
  },
  {
    stars: "/container.svg",
    text: "Working with SwiftNine Limited was an absolute pleasure. They handled our Hong Kong company setup professionally from start to finish. Every step from documentation to communication with local authorities — was smooth, fast, and transparent.",
    avatar: "/image-1.png",
    name: "Davidsantoos YT",
    handle: "@Davidsantoos",
    mask: "/pseudo-mask-group-1.svg",
  },
  {
    stars: "/container.svg",
    text: "Absolutely excellent service from start to finish! I was assisted with the setup of both my Hong Kong company and my US LLC, and the entire process was handled with remarkable efficiency and professionalism.",
    avatar: "/image-7.png",
    name: "Hugo Buil",
    handle: "@Hugo",
    mask: "/pseudo-mask-group-8.svg",
  },
  {
    stars: "/container.svg",
    text: 'They offer a seamless integration of marketing support and payment processing—truly serving as a "Ninja Problem Solver" for brands with big ideas. Overall, SwiftNine has made payment processing and international expansion smoother than I ever imagined.',
    avatar: "/image-8.png",
    name: "Nicole D",
    handle: "@Nicole",
    mask: "/pseudo-mask-group-2.svg",
  },
  {
    stars: "/container.svg",
    text: "I had a great experience opening my company in Hong Kong with this agency. The process took some time, but throughout it all, they were consistently attentive, transparent, and informative.",
    avatar: "/image-9.png",
    name: "David Sousa",
    handle: "@Davidsantoos",
    mask: "/pseudo-mask-group-4.svg",
  },
  {
    stars: "/container.svg",
    text: "The perfect partner for all e-commerce solutions. Especially when it comes to Hong Kong setups, Swiftnine offers the best and most affordable service in the area. A big thank you to Swiftnine; I can only recommend them to everyone and would gladly use them again!",
    avatar: "/image-10.png",
    name: "Selavine",
    handle: "@seanrose",
    mask: "/pseudo-mask-group-10.svg",
  },
];

export const MainSection = (): JSX.Element => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row1 = row1Ref.current!;
    const row2 = row2Ref.current!;
    const wrapper = wrapperRef.current!;

    const totalWidth = row1.scrollWidth;

    const tl1 = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });
    const tl2 = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });

    tl1.fromTo(row1, { x: 0 }, { x: -totalWidth, duration: 60 });
    tl2.fromTo(row2, { x: -totalWidth }, { x: 0, duration: 60 });

    const slowDown = () => {
      tl1.timeScale(0.3);
      tl2.timeScale(0.3);
    };

    const speedUp = () => {
      tl1.timeScale(1);
      tl2.timeScale(1);
    };

    wrapper.addEventListener("mouseenter", slowDown);
    wrapper.addEventListener("mouseleave", speedUp);

    return () => {
      wrapper.removeEventListener("mouseenter", slowDown);
      wrapper.removeEventListener("mouseleave", speedUp);
    };
  }, []);
  return (
    <section className="flex flex-col w-full items-center gap-[30px] pt-[3px] pb-[72px] px-0 relative mt-20 mb-20">
     <div className="relative w-full max-w-[1440px] h-[261px] z-[1] px-4 sm:px-0">
  {/* Badge */}
  <Badge className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#ffffff01] rounded-[32px] border border-solid border-[#4c2f8c] shadow-[inset_0px_-7px_11px_#a48fff1f] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] px-[15px] py-[5px] h-auto">
    <span className="[font-family:'Inter',Helvetica] font-medium text-[#ffffff66] text-sm tracking-[0] leading-5">
      Wall of love
    </span>
    <img
      className="absolute top-0 left-0 w-[106px] h-8"
      alt="Pseudo mask group"
      src="/pseudo-mask-group-12.svg"
    />
  </Badge>

  {/* Heading */}
  <h2 className="absolute top-14 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-[22px] leading-[30px] sm:text-[56px] sm:leading-[64px] font-medium text-center tracking-[0] font-['Roboto'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
    Our Clients Come
    <br />
    First, Always
  </h2>

  {/* Paragraph */}
  <p className="absolute top-[200px] left-1/2 -translate-x-1/2 text-[14px] leading-[22px] sm:text-base sm:leading-6 w-[90%] sm:w-auto [font-family:'Inter',Helvetica] font-normal text-[#efedfdb2] text-center tracking-[0] whitespace-normal">
    We take pride in the moment our clients become our friends.
  </p>
</div>


      <div ref={wrapperRef} className="relative w-full max-w-[1376px] h-[634px] z-0 overflow-hidden">
        <div ref={row1Ref} className="inline-flex items-start absolute top-0 left-0 gap-0">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex w-[504px] items-start pr-6">
              <Card className="w-[480px] h-[304px] rounded-2xl [background:radial-gradient(50%_50%_at_50%_50%,rgba(120,123,255,0.06)_0%,rgba(120,123,255,0)_100%),linear-gradient(180deg,rgba(255,255,255,0)_54%,rgba(255,255,255,0.04)_100%),linear-gradient(0deg,rgba(255,255,255,0.01)_0%,rgba(255,255,255,0.01)_100%)] border-0 relative">
                <CardContent className="flex flex-col items-start gap-6 p-6">
                  <img
                    className="w-full"
                    alt="Container"
                    src={testimonial.stars}
                  />

                  <div className="flex w-full items-start pr-[22px]">
                    <p className="flex items-center justify-center w-[402px] [font-family:'Inter',Helvetica] font-normal text-neutral-40 text-base tracking-[-0.24px] leading-6">
                      {testimonial.text}
                    </p>
                  </div>

                  <div className="flex w-full items-center gap-4">
                    <Avatar className="w-11 h-11 rounded-[22px]">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="object-cover"
                      />
                      <AvatarFallback>
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="inline-flex flex-col items-start">
                      <div className="[font-family:'Inter',Helvetica] font-medium text-[#f4f0ff] text-base tracking-[0] leading-6 whitespace-nowrap">
                        {testimonial.name}
                      </div>
                      <div className="[font-family:'Inter',Helvetica] font-normal text-[#efedfd99] text-sm tracking-[0] leading-5 whitespace-nowrap">
                        {testimonial.handle}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <img
                  className="absolute top-0 left-0 w-[480px] h-[304px] pointer-events-none"
                  alt="Pseudo mask group"
                  src={testimonial.mask}
                />
              </Card>
            </div>
          ))}
        </div>

        <div ref={row2Ref} className="inline-flex items-start absolute top-[330px] left-0 gap-0">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex w-[504px] items-start pr-6">
              <Card className="w-[480px] h-[304px] rounded-2xl [background:radial-gradient(50%_50%_at_50%_50%,rgba(120,123,255,0.06)_0%,rgba(120,123,255,0)_100%),linear-gradient(180deg,rgba(255,255,255,0)_54%,rgba(255,255,255,0.04)_100%),linear-gradient(0deg,rgba(255,255,255,0.01)_0%,rgba(255,255,255,0.01)_100%)] border-0 relative">
                <CardContent className="flex flex-col items-start gap-6 p-6">
                  <img
                    className="w-full"
                    alt="Container"
                    src={testimonial.stars}
                  />

                  <div className="flex w-full items-start pr-[22px]">
                    <p className="flex items-center justify-center w-[402px] [font-family:'Inter',Helvetica] font-normal text-neutral-40 text-base tracking-[-0.24px] leading-6">
                      {testimonial.text}
                    </p>
                  </div>

                  <div className="flex w-full items-center gap-4">
                    <Avatar className="w-11 h-11 rounded-[22px]">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="object-cover"
                      />
                      <AvatarFallback>
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="inline-flex flex-col items-start">
                      <div className="[font-family:'Inter',Helvetica] font-medium text-[#f4f0ff] text-base tracking-[0] leading-6 whitespace-nowrap">
                        {testimonial.name}
                      </div>
                      <div className="[font-family:'Inter',Helvetica] font-normal text-[#efedfd99] text-sm tracking-[0] leading-5 whitespace-nowrap">
                        {testimonial.handle}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <img
                  className="absolute top-0 left-0 w-[480px] h-[304px] pointer-events-none"
                  alt="Pseudo mask group"
                  src={testimonial.mask}
                />
              </Card>
            </div>
          ))}
        </div>

        <div className="absolute w-[104.22%] h-full top-0 left-[-2.11%] bg-[linear-gradient(270deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0.5)_17%,rgba(3,0,20,0)_33%,rgba(3,0,20,0)_50%,rgba(3,0,20,0)_67%,rgba(0,0,0,0.5)_83%,rgba(0,0,0,1)_100%)] pointer-events-none" />
      </div>
    </section>
  );
};
