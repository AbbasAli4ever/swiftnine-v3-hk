import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const employeeData = [
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image:
      "/freepik--add-blazer-till-shoulder-a-professional-attire-fro--609-3.png",
  },
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image:
      "/freepik--add-blazer-till-shoulder-a-professional-attire-fro--609-1.png",
  },
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image:
      "/freepik--add-blazer-till-shoulder-a-professional-attire-fro--609-2.png",
  },
  {
    name: "Employee Name",
    title: "Airwallex Support Coordinator",
    image:
      "/freepik--add-blazer-till-shoulder-a-professional-attire-fro--609-3.png",
  },
];

export const ComponentNodeSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-10 w-full py-10">
      <div className="flex flex-col w-full max-w-[1315px] items-start gap-[19.31px]">
        <div className="flex flex-col items-center w-full">
          <h1 className="[font-family:'Inter',Helvetica] font-medium text-[56px] text-center tracking-[-1.45px] leading-[64.9px]">
            <span className=" bg-gradient-to-r from-[rgba(146,67,255,1)] to-[rgba(255,255,255,1)] bg-clip-text text-transparent  tracking-[-0.81px]">
              We Take You From Zero to a<br />
              Fully{" "}
            </span>

            <span className="[font-family:'Jomolhari',Helvetica] text-zinc-50 tracking-[-0.81px]">
              Activated Hong Kong PSP
            </span>
          </h1>
        </div>

        <div className="flex flex-col items-center w-full">
          <p className="max-w-[840px] [font-family:'Segoe_UI_Symbol-Regular',Helvetica] font-normal text-zinc-400 text-xl text-center tracking-[0] leading-6">
            A Hong Kong PSP setup is a compliance maze... strict rules, banking
            barriers, and hidden requirements that most entrepreneurs aren&#39;t
            prepared for.
          </p>
        </div>
      </div>

      <h2 className="text-[40px] font-medium bg-[linear-gradient(138deg,rgba(151,103,228,1)_0%,rgba(109,5,254,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] ">
        Our Onboard Team
      </h2>
      <div className="flex items-center gap-7 w-full max-w-[1440px] overflow-hidden">
        {employeeData.map((employee, index) => (
          <Card
            key={index}
            className="flex-shrink-0 w-[366px] h-[366px] bg-transparent border-0 overflow-hidden"
          >
            <CardContent className="relative w-full h-full p-0">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt={employee.name}
                  src={employee.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-[29px]">
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-white text-2xl tracking-[0] leading-[33.8px] whitespace-nowrap">
                    {employee.name}
                  </h3>
                  <p className="[font-family:'Inter',Helvetica] font-normal text-white text-base tracking-[0] leading-[13.8px] whitespace-nowrap mt-2">
                    {employee.title}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
