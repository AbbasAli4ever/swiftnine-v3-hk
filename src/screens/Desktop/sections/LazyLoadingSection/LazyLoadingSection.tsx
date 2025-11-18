
import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Modal } from "../../../../components/ui/Modal";

 const LazyLoadingSection = (): JSX.Element => {

   const [showCalendly, setShowCalendly] = useState(false);
  
  return (
    <section
      className="relative container w-full overflow-hidden bg-cover bg-center bg-no-repeat mt-10 mb-2 lg:mt-52 lg:mb-52 rounded-[17px]"
      style={{ backgroundImage: "url(/div-lazy-background-image.png)" }}
    >
      <div className="absolute top-[-9.66%] left-[-5.32%] w-[110.64%] h-[31.46%] opacity-50 flex items-start pt-[221.34px]">
        <img
          className="absolute w-full h-full top-[-4682.08%] left-[-2.65%]"
          alt="Div lazy background"
          src="/div-lazy-background-image-mask.png"
        />
        <img
          className="relative flex-1 h-px mb-[-1.00px]"
          alt="Div"
          src="/div.svg"
        />
      </div>

      <img
        className="absolute w-full h-full top-0 left-0 rounded-lg "
        alt="Image"
        src="/bluebg.png"
      />

      <div className="relative flex flex-col items-center gap-4 mx-auto px-4 py-[143px]">
        <h1 className="max-w-[755px] text-center font-bold text-[56px] leading-[70.1px] tracking-[0] [font-family:'Roboto',Helvetica] bg-[linear-gradient(180deg,rgba(255,255,255,1)_22%,rgba(255,255,255,0.7)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
          Don&#39;t Let Payment Processors
          <br />
          Destroy Your Business
        </h1>

        <p className="max-w-[591px] text-center text-[18px] lg:text-[26px] leading-8  [font-family:'Roboto',Helvetica]">
          <span className="text-[#9b96b0]">
            One setup with us prevents all the nightmares.{" "}
          </span>
          <span className=" text-[#ffffff]">
            Join 1,000+ successful eCommerce entrepreneurs who chose protection.
          </span>
        </p>

        <div className="flex flex-col items-center gap-3 mt-8">
          <div className="flex flex-col sm:flex-row gap-3">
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
              window.open("https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions", "_blank");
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
              talk to a specialist now ! 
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
              book a free consultation!
            </span>
          </Button>
         </div>
         
        
          <p className="font-normal text-sm leading-5 tracking-[0] text-zinc-400 text-center [font-family:'Figtree',Helvetica]">
            ⚡ 100% Money-Back Guarantee
          </p>
        </div>
      </div>
       <Modal isOpen={showCalendly} onClose={() => setShowCalendly(false)}>
              <iframe
                src="https://calendly.com/numair-swiftnine/30min"
                width="100%"
                height="850"
                frameBorder="0"
                allowFullScreen
                className="rounded-b-xl"
              ></iframe>
            </Modal>
    </section>
  );
};
export default LazyLoadingSection