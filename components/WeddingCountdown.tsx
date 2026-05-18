"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

type CountdownProps = {
  targetDate: string;
};

export default function WeddingCountdown({ targetDate }: CountdownProps) {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    function updateCountdown() {
      const now = new Date();
      const end = new Date(targetDate);
      const distance = end.getTime() - now.getTime();

      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / DAY),
          hours: Math.floor((distance % DAY) / HOUR),
          minutes: Math.floor((distance % HOUR) / MINUTE),
          seconds: Math.floor((distance % MINUTE) / SECOND),
        });
      } else {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
      }
    }

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const items = [
    { label: "يوم", value: countdown.days },
    { label: "ساعة", value: countdown.hours },
    { label: "دقيقة", value: countdown.minutes },
    { label: "ثانية", value: countdown.seconds },
  ];

  return (
    <div className="mt-10 w-full max-w-md">
      <h3 className="mb-5 text-center text-2xl text-[#503900]">نعد اللحظات لنحتفل معكم</h3>

      <div className="grid grid-cols-4 gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center rounded-2xl border border-[#C9A227]/60 bg-white/30 p-3 shadow-sm"
          >
            <div className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl bg-[#C9A227] text-2xl font-bold text-white shadow-md">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={item.value}
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {String(item.value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="mt-2 text-sm text-[#503900]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}