import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "../../../../components/ui/card";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, FreeMode } from "swiper/modules";

// Swiper modules (default exports now)

// Swiper styles


const employeeData = [
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image: "/AirwallexSupportCoordinator.png",
  },
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image: "/AirwallexSupportCoordinator1.png",
  },
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image: "/AirwallexSupportCoordinator3.png",
  },
  // {
  //   name: "Employee Name",
  //   title: "Airwallex Support Coordinator",
  //   image: "/AirwallexSupportCoordinator5.png",
  // },
  // {
  //   title: "Airwallex Support Coordinator",
  //   image: "/AirwallexSupportCoordinator10.png",
  // },
  {
    title: "Airwallex Support Coordinator",
    image: "/AirwallexSupportCoordinator11.png",
  },
  {
    title: "Airwallex Support Coordinator",
    image: "/AirwallexSupportCoordinator14.png",
  },
  {
    title: "Banking Support Coordinator",
    image: "/BankingSupportCoordinator.png",
  },
  {
    title: "Banking Support Coordinator",
    image: "/BankingSupportCoordinator1.png",
  },
  {
    title: "Banking Support Coordinator",
    image: "/BankingSupportCoordinator2.png",
  },
  {
    title: "Company Registration Specialist",
    image: "/CompanyRegistrationSpecialist.png",
  },
  // {
  //  title: "Company Registration Specialist",
  //   image: "/CompanyRegistrationSpecialist2.png",
  // },
  {
    title: "Customer Success Assistant",
    image: "/CustomerSuccessAssistant15.png",
  },
    {
    title: "PayPal Support Coordinator",
    image: "/PayPalSupportCoordinator.png",
  },
     {
    title: "PayPal Support Coordinator",
    image: "/PayPalSupportCoordinator8.png",
  },
     {
    title: "PayPal Support Coordinator",
    image: "/PayPalSupportCoordinator15.png",
  },
];

export const ComponentNodeSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="flex flex-col items-center gap-10 w-full py-10">
      {/* Heading */}
      <div className="flex flex-col w-full max-w-[1315px]  gap-[19.31px]">
        <div className="flex flex-col items-center w-full">
          <h2 className="[font-family:'Inter',Helvetica]  font-bold text-[26px] leading-[34px] sm:leading-[42px] md:leading-[50px] lg:leading-[58px] xl:leading-[64.9px] lg:text-[56px] text-center tracking-[-1.45px] ">
            <span className=" bg-gradient-to-r from-[rgba(146,67,255,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent tracking-[-0.81px]">
              We Take You From Zero to a <br />
              Fully{" "}
            </span>
            <span className="[font-family:'Inter',Helvetica] text-zinc-50 tracking-[-0.81px]">
              Activated Hong Kong PSP
            </span>
          </h2>
        </div>
        <p className="max-w-[840px] mx-auto flex flex-col items-center  [font-family:'Inter',Helvetica] font-normal text-zinc-400 text-xl text-center tracking-[0] leading-6">
          A Hong Kong PSP setup is a compliance maze... strict rules, banking
          barriers, and hidden requirements that most entrepreneurs aren't prepared for.
        </p>
      </div>

      <h2 className="text-[26px] mx-10 font-medium bg-[linear-gradient(138deg,rgba(151,103,228,1)_0%,rgba(109,5,254,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
        Our Onboarding Team
      </h2>

      {/* Swiper Slider */}
      <div className="w-full max-w-[1440px] relative">
        <Swiper
          modules={[Navigation, Autoplay, FreeMode]}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false
          }}
          speed={2000}
          freeMode={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {employeeData.map((employee, index) => (
            <SwiperSlide key={index}>
              <Card
                className="w-full h-[366px] bg-transparent border-0 overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="relative w-full h-full p-0">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image                       className="w-full h-auto object-cover"
                      alt={employee.name || "Employee"}
                      src={employee.image}
                    width={800} height={600} />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                        hoveredIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  {/* Overlay (desktop only) */}
<div
  className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent 
  transition-opacity duration-300 
  hidden md:block 
  ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}
></div>

{/* Title */}
<div
  className={`absolute bottom-0 left-0 right-0 p-[8px] transition-all duration-300  
  opacity-100 translate-y-0 
  ${hoveredIndex === index ? "md:opacity-100 md:translate-y-0" : "md:opacity-0 md:translate-y-4"}`}
>
  <p className="[font-family:'Inter',Helvetica] bg-[linear-gradient(138deg,rgba(151,103,228,1)_0%,rgba(109,5,254,1)_100%)] 
    [-webkit-background-clip:text] bg-clip-text 
    [-webkit-text-fill-color:transparent] [text-fill-color:transparent] 
    text-center font-normal text-base tracking-[0] leading-[13.8px] whitespace-nowrap mt-2">
      {employee.title}
  </p>
</div>

                  </div>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
