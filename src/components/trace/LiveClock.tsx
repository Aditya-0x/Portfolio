"use client";

import { useEffect, useState } from "react";

export function LiveClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("--:-- IST");

  useEffect(() => {
    const fmt = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(`${str} IST`);
      } catch {
        setTime("IST");
      }
    };
    fmt();
    const id = window.setInterval(fmt, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span className={`t-mono ${className}`}>{time}</span>;
}
