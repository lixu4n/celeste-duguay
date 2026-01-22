"use client";

import { useState, useEffect } from "react";

interface NavbarProps {
  onLogoClick: () => void;
}

export default function Navbar({ onLogoClick }: NavbarProps) {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [seasonEmoji, setSeasonEmoji] = useState<string>("");

  useEffect(() => {
    // Set initial season emoji !
    const updateSeasonEmoji = () => {
      const now = new Date();
      const month = now.getMonth() + 1; // 1-12
      
      if (month === 12 || month === 1 || month === 2) {
        setSeasonEmoji("❄️");
      } else if (month >= 3 && month <= 5) {
        setSeasonEmoji("🌷");
      } else if (month >= 6 && month <= 8) {
        setSeasonEmoji("☀️");
      } else {
        setSeasonEmoji("🍂");
      }
    };

    // Time anmd Date Updated
    const updateTime = () => {
      const now = new Date();
      const ottawaTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Toronto" }));
      
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
      const day = days[ottawaTime.getDay()];
      const month = months[ottawaTime.getMonth()];
      const date = ottawaTime.getDate();
      
      let hours = ottawaTime.getHours();
      const minutes = ottawaTime.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutesStr = minutes < 10 ? `0${minutes}` : minutes;
      
      setCurrentTime(`${day} ${month} ${date} ${hours}:${minutesStr} ${ampm}`);
    };

    updateSeasonEmoji();
    updateTime();
    
    // Update time every minute
    const interval = setInterval(updateTime, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full px-6 py-2.5 bg-white/45 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left side - Logo */}
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="text-xl">👩🏻</span>
          <span className="text-sm font-medium text-[#685c6e]">Celeste</span>
        </button>

        {/* Right side navigation bar : seasonal emoji, date/time and current location*/}
        <div className="flex items-center gap-3 text-sm text-[#685c6e]">
          <span className="text-lg">{seasonEmoji}</span>
          <span className="font-mono">{currentTime}</span>
          <span className="text-s text-black-600">Ottawa</span>
        </div>
      </div>
    </div>
  );
}
