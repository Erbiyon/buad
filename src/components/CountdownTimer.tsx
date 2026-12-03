"use client";

import { useEffect, useState } from "react";
import { INVITATION } from "@/config/invitation";

interface TimeLeft {
  status: "upcoming" | "today" | "completed";
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const startMs = new Date(INVITATION.eventStartIso).getTime();
  const endMs = new Date(INVITATION.eventEndIso).getTime();
  const nowMs = Date.now();

  if (nowMs >= startMs && nowMs <= endMs) {
    return { status: "today", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs > endMs) {
    return { status: "completed", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, startMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { status: "upcoming", days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const sync = () => setTimeLeft(calculateTimeLeft());
    sync();
    const timer = window.setInterval(sync, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft?.status === "today") {
    return (
      <div
        className="mx-auto max-w-md rounded-xl border border-[#C59638] bg-[#F7F1E5] px-5 py-4 text-center"
        role="status"
      >
        <p className="font-serif text-lg font-semibold text-[#9A3412] leading-relaxed">
          วันนี้เป็นวันงานมงคลอุปสมบท (บวชนาคคู่)
        </p>
        <p className="text-sm text-[#5C4F42] leading-relaxed">
          ขอเรียนเชิญเพื่อน ๆ ร่วมอนุโมทนาบุญ ณ วัดศรีสมบูรณ์
        </p>
      </div>
    );
  }

  if (timeLeft?.status === "completed") {
    return (
      <div
        className="mx-auto max-w-md rounded-xl border border-[#E6D7B9] bg-[#F7F1E5] px-5 py-4 text-center"
        role="status"
      >
        <p className="font-serif text-lg font-semibold text-[#6B4C12] leading-relaxed">
          ขออนุโมทนาบุญกับเพื่อน ๆ ทุกท่าน
        </p>
        <p className="text-sm text-[#5C4F42] leading-relaxed">
          งานอุปสมบทเมื่อวันที่ 28 ธันวาคม 2569 สำเร็จลุล่วงด้วยความเรียบร้อย
        </p>
      </div>
    );
  }

  const units = [
    { label: "วัน", value: timeLeft ? String(timeLeft.days) : "--" },
    { label: "ชั่วโมง", value: timeLeft ? padTwo(timeLeft.hours) : "--" },
    { label: "นาที", value: timeLeft ? padTwo(timeLeft.minutes) : "--" },
    { label: "วินาที", value: timeLeft ? padTwo(timeLeft.seconds) : "--" },
  ];

  return (
    <div className="mx-auto max-w-lg" aria-label="นับถอยหลังสู่วันงานอุปสมบท">
      <p className="mb-3 text-xs font-medium tracking-wide text-[#6B4C12] uppercase">
        นับถอยหลังสู่วันงานมงคล
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex min-h-[76px] flex-col items-center justify-center rounded-xl border border-[#E6D7B9] bg-[#FDFBF7] px-2 py-3 shadow-xs"
          >
            <span className="font-serif text-2xl font-bold tabular-nums text-[#9A3412] sm:text-3xl leading-tight">
              {unit.value}
            </span>
            <span className="mt-1 text-xs font-medium text-[#5C4F42] sm:text-sm">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
