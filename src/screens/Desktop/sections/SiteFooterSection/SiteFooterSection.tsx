import { MailIcon, MapPin, PhoneIcon } from "lucide-react";
import Image from "next/image";
<link rel="preload" as="image" href="/footerbgse.webp" />


const achievements = [
  "2500+ Successful Setups",
  "€100M+ Processed Monthly",
  "4 Years of Excellence",
  "24/7 Support Guarantee",
];

export const SiteFooterSection = () => {
  return (
   <footer className="relative flex flex-col w-full pt-[49px] pb-12 px-4 lg:px-36 border-t border-[#9767e433]">
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <Image       src="/footerbgse.webp"
      alt="Footer Background"
      className="w-full h-full object-cover opacity-70"
    width={800} height={600} />
  </div>

  {/* Foreground Content */}
  <div className="relative z-10 flex flex-col w-full gap-8">
    {/* Top Footer: Info + Contact */}
    <div className="flex flex-col p-8 items-start justify-center w-full gap-10 lg:flex-row lg:gap-8">
      {/* Left Column */}
      <div className="flex flex-col w-full lg:w-[560px] items-start gap-4">
        <Image           className="w-[160px] lg:w-[214px] h-auto"
          alt="Rectangle"
          src="/frame-427322003.webp"
        width={800} height={600} />
        <p className="[font-family:'Inter',Helvetica] font-normal text-zinc-400 text-base lg:text-lg tracking-[0] leading-6 lg:leading-7">
          Your Gateway to Global eCommerce
        </p>
        <div className="flex flex-col items-start w-full gap-2">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-center w-full gap-2">
              <span className="text-sm text-green-400">✅</span>
              <span className="[font-family:'Inter',Helvetica] text-zinc-50 text-sm leading-5">
                {achievement}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column */}
      <div className="flex flex-col w-full lg:w-[560px] items-start gap-4">
        <h4 className="[font-family:'Inter',Helvetica] font-normal text-zinc-50 text-lg lg:text-xl tracking-[-0.5px] leading-6 lg:leading-7">
          Get In Touch
        </h4>
        <div className="flex flex-col items-start w-full gap-3">
          <div className="flex items-center w-full gap-3">
            <MailIcon className="w-5 h-5 text-zinc-400" />
            <span className="[font-family:'Inter',Helvetica] text-zinc-400 text-sm lg:text-base leading-6 whitespace-nowrap">
              info@swiftnine.com
            </span>
          </div>
          <div className="flex items-center w-full gap-3">
            <PhoneIcon className="w-5 h-5 text-zinc-400" />
            <a
              href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
            target="_blank"
        rel="noopener noreferrer"
              onClick={() => {
    // ✅ Google Analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "contact_button_click", {
        event_category: "engagement",
        event_label: "Claim HK Company",
      });
    }

    // ✅ Meta Pixel
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "Contact");
    }

    // ✅ Detect UTM source
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");

    // ✅ WhatsApp message logic
    const whatsappUrl =
      utmSource === "google"
        ? "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team%2C%20I%20found%20you%20on%20Google!%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
        : "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions";

    // ✅ Open WhatsApp
    window.open(whatsappUrl, "_blank");
  }}
          
       
              className="cursor-pointer [font-family:'Inter',Helvetica] text-zinc-400 hover:text-zinc-200 text-sm lg:text-base leading-6 whitespace-nowrap transition-colors"
            >
              WhatsApp: +44 7848 102776
            </a>
          </div>
          {/* <div className="flex items-center w-full gap-3">
            <MapPin className="w-5 h-5 text-zinc-400" />
            <span className="[font-family:'Inter',Helvetica] text-zinc-400 text-sm lg:text-base leading-6 whitespace-nowrap">
              16192 Coastal Hwy, Lewes, DE 19958, USA.
            </span>
          </div>
          <div className="flex items-center w-full gap-3">
            <MapPin className="w-5 h-5 text-zinc-400" />
            <span className="[font-family:'Inter',Helvetica] text-zinc-400 text-sm lg:text-base leading-6 whitespace-nowrap">
              Sharjah Media City, Al Messaned, Al Mitsannid - Sharjah - United Arab Emirates.
            </span>
          </div> */}
        </div>
      </div>
    </div>

    {/* Bottom Footer */}
    <div className="flex flex-col items-start pt-8 w-full border-t border-[#9767e433]">
      <p className="w-full text-center [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-xs lg:text-sm leading-5">
        © 2026 SwiftNine. Turning payment problems into profit opportunities.
      </p>
    </div>
  </div>
</footer>
  );
};
