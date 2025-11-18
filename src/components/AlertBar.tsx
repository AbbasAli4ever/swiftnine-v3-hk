"use client";
import { useEffect, useState } from "react";

const AlertBar = () => {
  const calculateTimeLeft = () => {
    const targetDate = new Date("2025-11-28T23:50:00").getTime();
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0)
      return { days: "00", hours: "00", minutes: "00", seconds: "00" };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      days: String(days).padStart(2, "0"),
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#FF2D55] text-white text-center py-1 px-2 sm:px-4 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 fixed top-0 left-0 z-[1000] font-semibold">
      <span className="text-xs ">
        🔥 Avail 10% Black Friday discount on all our packages. Avail within:
      </span>

      <div className="flex items-center gap-2 text-xs ">
        <span className="bg-black/40 px-2 py-1 rounded-md">{timeLeft.days}d</span>
        <span>:</span>
        <span className="bg-black/40 px-2 py-1 rounded-md">{timeLeft.hours}h</span>
        <span>:</span>
        <span className="bg-black/40 px-2 py-1 rounded-md">{timeLeft.minutes}m</span>
        <span>:</span>
        <span className="bg-black/40 px-2 py-1 rounded-md">{timeLeft.seconds}s</span>
      </div>
    </div>
  );
};

export default AlertBar;
