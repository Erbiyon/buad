"use client";

import { useState } from "react";
import { CalendarPlus, Check, Copy, MapPin, Share2 } from "lucide-react";
import { INVITATION } from "@/config/invitation";

function buildIcsContent(): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Buad Dual Ordination//TH",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:buad-20261228-watsrisomboon@buad.vercel.app",
    "DTSTAMP:20261203T000000Z",
    "DTSTART;TZID=Asia/Bangkok:20261228T070000",
    "DTEND;TZID=Asia/Bangkok:20261228T170000",
    `SUMMARY:${INVITATION.calendarSummary}`,
    `DESCRIPTION:${INVITATION.calendarDescription}`,
    `LOCATION:${INVITATION.venue.compactAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function HeroActionButtons() {
  const [feedback, setFeedback] = useState<string>("");

  const handleDownloadIcs = () => {
    const ics = buildIcsContent();
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ordination-28-dec-2569.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setFeedback("ดาวน์โหลดไฟล์ปฏิทิน (.ics) เรียบร้อยแล้ว");
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `${INVITATION.headline} ${INVITATION.dateText} ${INVITATION.venue.fullAddress}`;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: INVITATION.headline,
          text: shareText,
          url: shareUrl,
        });
        setFeedback("เปิดหน้าต่างแชร์เรียบร้อยแล้ว");
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setFeedback("คัดลอกลิงก์และข้อความคำเชิญเรียบร้อยแล้ว");
    } catch {
      setFeedback("กรุณาคัดลอก URL จากแถบที่อยู่ของเบราว์เซอร์เพื่อส่งให้เพื่อน");
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={INVITATION.venue.googleMapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#9A3412] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#7C2D12] sm:text-base"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>เปิดแผนที่วัดศรีสมบูรณ์</span>
        </a>

        <a
          href={INVITATION.googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C59638] bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#6B4C12] transition-colors duration-200 hover:bg-[#F7F1E5] sm:text-base"
        >
          <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>บันทึกใน Google Calendar</span>
        </a>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6D7B9] bg-white px-4 py-3 text-sm font-medium text-[#5C4F42] transition-colors duration-200 hover:border-[#C59638] hover:text-[#1F1A17] sm:text-base"
        >
          <CalendarPlus className="h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
          <span>ไฟล์ปฏิทิน (.ics)</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6D7B9] bg-white px-4 py-3 text-sm font-medium text-[#5C4F42] transition-colors duration-200 hover:border-[#C59638] hover:text-[#1F1A17] sm:text-base"
        >
          <Share2 className="h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
          <span>แชร์ให้เพื่อน</span>
        </button>
      </div>

      <p
        aria-live="polite"
        className="min-h-[24px] text-sm font-medium text-[#6B4C12]"
      >
        {feedback}
      </p>
    </div>
  );
}

export function CopyAddressButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INVITATION.venue.compactAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C59638] bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#6B4C12] transition-colors duration-200 hover:bg-[#F7F1E5] sm:text-base"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
          <span>คัดลอกที่อยู่วัดแล้ว</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>คัดลอกชื่อวัดและที่อยู่</span>
        </>
      )}
    </button>
  );
}
