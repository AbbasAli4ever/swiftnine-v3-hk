import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";

interface TestimonialCardProps {
  stars: string;
  text: string;
  name: string;
  handle: string;
  mask: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  stars,
  text,
  name,
  handle,
  mask,
}) => {
  return (
    <div className="relative w-[90vw]  sm:w-[480px] md:w-[420px] lg:w-[460px] xl:w-[420px] sm:h-[280px] md:h-[300px] lg:h-[320px] xl:h-[285px] rounded-2xl border border-[#2a2a3a] bg-[#1b1b29] overflow-hidden shadow-lg">
      {/* Inner content */}
      <div className="relative z-10 flex flex-col items-start gap-2 p-4 sm:gap-3 sm:p-6">
        <img className="w-full mt-3 sm:mt-4 lg:mt-5" alt="Stars" src={stars} />

        <div className="flex items-start w-full">
          <p className="text-sm leading-6 sm:text-sm text-neutral-40 font-inter">
            {text}
          </p>
        </div>

        <div className="flex items-center w-full gap-3 sm:gap-4">
          <Avatar className="w-10 h-10 rounded-full sm:w-8 sm:h-8">
            <AvatarImage src="/profile.png" alt={name} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="flex flex-col">
            <div className="text-sm sm:text-xs font-medium text-[#f4f0ff]">
              {name}
            </div>
            <div className="text-xs sm:text-sm text-[#efedfd99]">{handle}</div>
          </div>
        </div>
      </div>

      {/* Mask overlay */}
      
    </div>
  );
};

export default TestimonialCard;
