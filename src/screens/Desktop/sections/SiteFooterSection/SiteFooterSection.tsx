import { MailIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";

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
        <Image
          src="/footerbgse.webp"
          alt="Footer Background"
          className="w-full h-full object-cover opacity-70"
          width={800}
          height={600}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col w-full gap-8">
        {/* Top Footer */}
        <div className="flex flex-col p-8 w-full gap-10 lg:flex-row lg:gap-12">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col w-full lg:w-1/3 gap-4">
            <Image
              className="w-[160px] lg:w-[214px] h-auto"
              alt="SwiftNine Logo"
              src="/frame-427322003.webp"
              width={800}
              height={600}
            />
            <p className="font-normal text-zinc-400 text-base lg:text-lg leading-6 lg:leading-7">
              Your Gateway to Global eCommerce
            </p>

            <div className="flex flex-col gap-2">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-sm text-green-400">✅</span>
                  <span className="text-zinc-50 text-sm">
                    {achievement}
                  </span>
                </div>
              ))}
            </div>
          </div>
 <div className="flex flex-col w-full lg:w-1/3 gap-4">
            <h3 className="text-white font-bold text-[17px]">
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
                    className="text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 2: Contact */}
          <div className="flex flex-col w-full lg:w-1/3 gap-4">
            <h4 className="text-zinc-50 text-lg lg:text-xl">
              Get In Touch
            </h4>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <MailIcon className="w-5 h-5 text-zinc-400" />
                <span className="text-zinc-400 text-sm lg:text-base">
                  info@swiftnine.com
                </span>
              </div>

              <div className="flex items-center gap-3">
                <PhoneIcon className="w-5 h-5 text-zinc-400" />
                <a
                  href="https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-zinc-200 transition-colors text-sm lg:text-base"
                >
                  WhatsApp: +44 7848 102776
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Social Links */}
         
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 w-full border-t border-[#9767e433]">
          <p className="text-center text-zinc-400 text-xs lg:text-sm">
            © 2026 SwiftNine. Turning payment problems into profit opportunities.
          </p>
        </div>
      </div>
    </footer>
  );
};
