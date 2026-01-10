 
 "use client";
 import { useEffect, useState } from "react";
 import Image from "next/image";
import { Modal } from "./ui/Modal";

 const Nav = () => {
  const [showCalendly, setShowCalendly] = useState(false);

   return (
    <>
     <nav
          className="flex items-center justify-between px-1 sm:px-8 md:px-12 lg:px-[100px] py-3 w-full z-50 bg-[#ffffff0d] backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <Image
              src="/HK-LOGO.png"
              alt="Frame"
              className="w-[120px] sm:w-[160px] md:w-[180px] h-auto object-contain"
              width={180}
              height={50}
              priority
            />
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <button
              onClick={() => setShowCalendly(true)}
              className="relative flex items-center justify-center px-3 sm:px-6 py-2 rounded-lg border border-white/20 text-white font-medium text-[9px] sm:text-sm md:text-base whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#6d05fe]/20 hover:bg-[#6d05fe]/60 active:scale-[0.97]"
            >
              Book a Free Consultation!
            </button>

          </div>
       
        </nav>
         <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
            <iframe
              src="https://calendly.com/numair-swiftnine/30min"
              width="100%"
              height="850"
              allowFullScreen
              className="rounded-b-xl"
            ></iframe>
          </Modal>
    </>
   
   );
 };
 
 export default Nav;
 
 
 
 
 
 
 
 
