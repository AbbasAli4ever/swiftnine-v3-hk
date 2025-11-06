"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

 const PartnerLogos = [
    // { src: '/icons/amazon.png', alt: 'amazon' },
    { src: '/icons/shopify.png', alt: 'shopify' },
    { src: '/icons/paypal.png', alt: 'paypal' },
    { src: '/icons/payoneer.png', alt: 'payoneer' },
    { src: '/icons/aspire.png', alt: 'aspire' },
    { src: '/icons/oceanpayments.png', alt: 'oceanpayments' },
    { src: '/icons/worldfirst.png', alt: 'worldfirst' },
    // { src: '/icons/triplewhale.png', alt: 'triplewhale' },
    // { src: '/icons/tiktok.png', alt: 'tiktok' },
    // { src: '/icons/google.png', alt: 'google' },
    // { src: '/icons/facebook.png', alt: 'facebook' },
    { src: '/icons/klarna.png', alt: 'klarna' },
    { src: '/icons/applepay.png', alt: 'apple-pay' },
    { src: '/icons/gpay.png', alt: 'gpay' },
    { src: '/icons/mastercard.png', alt: 'mastercard' },
    // { src: '/icons/woo.png', alt: 'woo' },
    { src: '/icons/visa.png', alt: 'visa' },
    // { src: '/icons/openai.png', alt: 'openAI' },

];

export default function TrustedBy() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const STRIP = [...PartnerLogos, ...PartnerLogos];

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const SPEED_PX_PER_SEC = 30;

    const build = () => {
      tweenRef.current?.kill();
      gsap.set(track, { x: 0 });

      const half = track.scrollWidth / 2;
      const duration = half / SPEED_PX_PER_SEC;

      tweenRef.current = gsap.fromTo(
        track,
        { x: 0 },
        { x: -half, ease: "none", duration, repeat: -1 }
      );
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(track);

    const slowDown = () => tweenRef.current?.timeScale(0.35);
    const speedUp = () => tweenRef.current?.timeScale(1);

    container.addEventListener("mouseenter", slowDown);
    container.addEventListener("mouseleave", speedUp);
    container.addEventListener("touchstart", slowDown, { passive: true });
    container.addEventListener("touchend", speedUp);
    container.addEventListener("touchcancel", speedUp);

    return () => {
      ro.disconnect();
      container.removeEventListener("mouseenter", slowDown);
      container.removeEventListener("mouseleave", speedUp);
      container.removeEventListener("touchstart", slowDown);
      container.removeEventListener("touchend", speedUp);
      container.removeEventListener("touchcancel", speedUp);
      tweenRef.current?.kill();
    };
  }, []);

  return (
    <section className="z-10 w-full">
      <div className="max-w-4xl px-4 mx-auto  md:px-6 m-3 mb-7">
        <h2 className="text-center text-lg  text-[#4a4b62] font-text">
          Trusted and partnered with the world&apos;s payment processors
        </h2>

        <div
          ref={containerRef}
          className="relative mt-7 overflow-hidden partners-mask"
          aria-label="Partner logos carousel"
        >
          <ul
            ref={trackRef}
            className="flex items-center gap-12 pr-12 md:gap-12 md:pr-20 w-max"
          >
            {STRIP.map((logo, i) => (
              <li key={`${logo.src}-${i}`} className="shrink-0">
                <div className="transition-opacity opacity-40 hover:opacity-100">
                 <img
  src={logo.src}
  alt={logo.alt}
  width={200}
  height={45}
  className="w-auto h-8 md:h-10 lg:h-8"
/>
                </div>
                <span className="sr-only">{logo.alt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Edge fade with your requested mask */}
   <style>{`
  .partners-mask {
    -webkit-mask-image: linear-gradient(
      to right,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 1) 12.5%,
      rgba(0, 0, 0, 1) 87.5%,
      rgba(0, 0, 0, 0) 100%
    );
    mask-image: linear-gradient(
      to right,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 1) 12.5%,
      rgba(0, 0, 0, 1) 87.5%,
      rgba(0, 0, 0, 0) 100%
    );
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }

  @media (prefers-reduced-motion: reduce) {
    .partners-mask ul {
      transform: none !important;
    }
  }
`}</style>

    </section>
  );
}
