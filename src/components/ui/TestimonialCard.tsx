import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";

interface TestimonialCardProps {
  stars: string;
  text: string;
  name: string;
  handle: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  stars,
  text,
  name,
  handle,
}) => {
  return (
    <div className="relative w-[83vw] h-auto  sm:w-[420px]  sm:h-auto rounded-2xl border border-[#2a2a3a] bg-[#18181c] overflow-hidden shadow-lg flex flex-col justify-between">
      {/* Inner content */}
      <div className="relative z-10 flex flex-col flex-grow p-4 sm:p-5">
        {/* Stars */}
      <img className="w-full mt-3 sm:mt-2 " alt="Stars" src={stars} width={120} height={24} />

        {/* Text */}
        <p className="text-sm sm:text-base leading-6 text-neutral-40 font-inter flex-grow mt-2">
          {text}
        </p>
      </div>

      {/* Avatar and name - pinned at bottom */}
      <div className="relative z-10 flex items-center w-full gap-3 sm:gap-4 px-4 sm:px-5 pb-4 sm:pb-5">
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
  );
};

export default TestimonialCard;
