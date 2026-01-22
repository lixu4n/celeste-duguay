"use client";

import { useEffect, useState } from "react";

type InnerWindowProps = {
  title?: string;
  children: React.ReactNode;
};

export default function InnerWindow({ title = "Home", children }: InnerWindowProps) {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const ottawaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "America/Toronto" })
      );

      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

      const day = days[ottawaTime.getDay()];
      const month = months[ottawaTime.getMonth()];
      const date = ottawaTime.getDate();

      let hours = ottawaTime.getHours();
      const minutes = ottawaTime.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12;
      const minutesStr = minutes < 10 ? `0${minutes}` : minutes;

      setCurrentTime(`${day} ${month} ${date} ${hours}:${minutesStr} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl border border-white/60 bg-white/55 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden">
      {/* Inner “title bar” */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/35 border-b border-white/50">
        <div className="flex items-center gap-3">
          {/* traffic lights */}
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/90" />
            <span className="w-3 h-3 rounded-full bg-green-400/90" />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-base">👩🏻</span>
            <span className="text-sm font-medium text-gray-800">{title}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-700">
          <span className="font-mono">{currentTime}</span>
          <span className="text-gray-800">Ottawa</span>
        </div>
      </div>

      {/* Inner content */}
      <div className="p-6 md:p-8">{children}</div>
    </div>
  );
}
