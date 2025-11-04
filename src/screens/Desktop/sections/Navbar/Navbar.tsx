'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const NavBar = (): JSX.Element => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Close the mobile menu when resizing up to desktop
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('resize', onResize);

    // Optional cleanup on unmount
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ✅ Function to handle WhatsApp button click
  const handleContactClick = () => {
    // Example Google Analytics tracking event (safe even if gtag isn't defined)
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'contact_button_click', {
        event_category: 'engagement',
        event_label: 'WhatsApp Chat',
      });
    }

    // ✅ Open WhatsApp chat
    window.open('https://wa.me/447848102776', '_blank');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-3
                   bg-white/5 backdrop-blur-md supports-[backdrop-filter]:bg-white/5
                   rounded-b-2xl border-b border-white/10"
        aria-label="Global"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3" aria-label="Home">
            <div className="relative h-10 w-[180px]">
              <Image
                src="/frame-427322003.webp"
                alt="Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </a>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="contactButton"
              onClick={handleContactClick}
              className="relative inline-flex items-center gap-2.5 px-6 py-2.5
                         bg-[#6c04fd] hover:opacity-95 active:opacity-90
                         rounded-lg overflow-hidden transition cursor-pointer
                         focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              <img className="w-6 h-[20px]" alt="Chat" src="/frame-12.svg" />
              <span className="font-semibold text-[#eeeeee] tracking-wide">
                Let Chat
              </span>
              <span className="absolute -z-10 top-2.5 -left-14 w-[98px] h-[70px] rounded-[49px/35px] bg-[#d9d9d9] blur-[27px]" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-md p-2
                         text-gray-100 hover:bg-white/10 focus:outline-none
                         focus:ring-2 focus:ring-white/40"
            >
              <span className="sr-only">Open main menu</span>
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <div
          id="mobile-menu"
          className={`lg:hidden transition-[max-height,opacity] duration-300 overflow-hidden
                      ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="pt-3 pb-4 flex flex-col gap-3">
            <button
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3
                         bg-[#6c04fd] rounded-lg overflow-hidden
                         focus:outline-none focus:ring-2 focus:ring-white/40"
              onClick={handleContactClick}
            >
              <img className="w-6 h-[20px]" alt="Chat" src="/frame-12.svg" />
              <span className="font-semibold text-[#eeeeee] tracking-wide">
                Let Chat
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default NavBar