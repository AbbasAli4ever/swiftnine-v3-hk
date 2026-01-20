import Image from "next/image";
import React from "react";

const SiteFooterSection: React.FC = () => {
  return (
    <footer className="text-white bg-black">
      {/* Top Grid Section */}
      

      <div
        className="
          w-[90%] max-w-6xl mx-auto
          grid grid-cols-2 auto-rows-min
          lg:grid-cols-4
          gap-10
          py-7
          text-left
        "
      >
        {/* Column 1: Logo and Tagline */}
        <div className="flex flex-col items-start gap-1 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-center gap-2">
            <Image
              src="/logo.png"
              alt="Swiftnine logo"
              width={200}
              height={30}
            />
          </div>
          <p className="text-base sm:text-lg text-transparent [font-family:'Inter',Helvetica] bg-clip-text bg-[radial-gradient(circle_at_center,_#771ff6_5%,_#ffffff_90%)]">
            No Limit
          </p>
        </div>

     
      
        {/* Column 2: Follow Us */}
        <div>
          <h3 className="mb-2 text-[#ffffff] font-semibold [font-family:'Inter',Helvetica] text-[17px]">
            Follow us
          </h3>
          <ul className="space-y-1 text-[15px]">
            {[
              {
                name: "Instagram",
                href: "https://www.instagram.com/swiftninellc?igsh=MWUzaDI2YXh2MGtoMg==",
              },
              {
                name: "LinkedIn",
                href: "https://www.linkedin.com/company/swiftnine/posts/?feedView=all",
              },
              {
                name: "X",
                href: "https://x.com/swiftninellc?s=21&t=4KD55ul52nQH_jCc3hWXmA",
              },
              {
                name: "Facebook",
                href: "https://www.facebook.com/share/17NnG9FUJg/?mibextid=wwXIfr",
              },
            ].map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 [font-family:'Inter',Helvetica] "
                >
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Help */}
        <div className="lg:col-span-1">
          <h3 className="mb-2 text-[#ffffff] font-semibold [font-family:'Inter',Helvetica] text-[17px]">
            Get In Touch
          </h3>
          <ul className="space-y-1 text-[14px]">
            <li className="text-[#ffffff] font-semibold">
              For product support
            </li>
            <li>
              <a
                 href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                className="text-[#b4b1b1] duration-200 [font-family:'Inter',Helvetica]"
              >
                Contact us
              </a>
            </li>
            <li className="text-[#ffffff] [font-family:'Inter',Helvetica] font-semibold">
              For partnership inquiries
            </li>
            <li>
              <a
                href="mailto:info@swiftnine.com"
                className="text-[#b4b1b1] duration-200 [font-family:'Inter',Helvetica]"
              >
                office@swiftnine.com
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Offices */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="mb-2 text-[#ffffff] font-semibold [font-family:'Inter',Helvetica] text-[17px]">
            Offices
          </h3>
          <ul className="space-y-3 text-[14px]">
            <li>
              <p className="text-[#ffffff] font-semibold [font-family:'Inter',Helvetica]">Hong Kong Office</p>
              <p className="text-[#b4b1b1] [font-family:'Inter',Helvetica]">
                RM03, 24/F, HO KING COMM CTR, 2-16 FAYUEN ST, MONG KOK HONG KONG, Mong Kok, Hong Kong
              </p>
            </li>
            <li>
              <p className="text-[#ffffff] font-semibold [font-family:'Inter',Helvetica]">Dubai Office</p>
              <p className="text-[#b4b1b1] [font-family:'Inter',Helvetica]">
                Sharjha media city, Al Messaned, Al Mtsannid Suburb, Sharjah, United Arab Emirates
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="w-[90%] mx-auto h-px mt-10 max-w-6xl  bg-[#323232]"></div>

      {/* Bottom Section */}
      <div className="w-[90%] text-[12px] max-w-6xl mx-auto flex items-center text-gray-400 py-2 px-2 sm:py-5 sm:px-0">
        {/* Bottom Left */}
        <div className="font-medium text-white [font-family:'Inter',Helvetica] flex justify-center w-full items-center">
          <div>
            <p className=" text-white [font-family:'Inter',Helvetica] font-bold">SwiftNine LLC <span> Copyright &copy; SwiftNine 2026</span></p>
            
          </div>

          {/* On mobile, show privacy link next to text */}
         
        </div>

        {/* On desktop, right-aligned privacy link */}
       
      </div>
    </footer>
  );
};

export default SiteFooterSection;
