"use client";

import Image from "next/image";
import { Download, X, ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";

interface ImageLightboxCardProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  preload?: boolean;
  downloadHref?: string;
  downloadName?: string;
  sizes?: string;
}

export function ImageLightboxCard({
  src,
  width,
  height,
  alt,
  caption,
  preload = false,
  downloadHref,
  downloadName,
  sizes = "(max-width: 768px) 100vw, 768px",
}: ImageLightboxCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="space-y-3">
      <div className="group relative overflow-hidden rounded-2xl border border-[#C59638]/70 bg-[#FDFBF7] p-2 shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`ขยายดูภาพ: ${alt}`}
          className="relative block w-full cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-[#9A3412]"
        >
          <Image
            src={src}
            width={width}
            height={height}
            alt={alt}
            preload={preload}
            quality={90}
            sizes={sizes}
            className="h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#E6D7B9] bg-[#1F1A17]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-opacity duration-200 group-hover:bg-[#9A3412]">
            <ZoomIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>กดเพื่อขยายดูภาพใหญ่</span>
          </span>
        </button>
      </div>

      {(caption || downloadHref) && (
        <div className="flex flex-col items-center justify-between gap-2.5 sm:flex-row">
          {caption ? (
            <p className="text-center text-xs font-medium text-[#5C4F42] sm:text-left sm:text-sm">
              {caption}
            </p>
          ) : (
            <span />
          )}

          {downloadHref && (
            <a
              href={downloadHref}
              download={downloadName ?? true}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C59638] bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#6B4C12] transition-colors duration-200 hover:bg-[#F7F1E5] sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>บันทึกรูปการ์ด</span>
            </a>
          )}
        </div>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#C59638] bg-[#FDFBF7] p-3 shadow-2xl sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#1F1A17] line-clamp-1">
                {caption ?? alt}
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="ปิดหน้าต่างขยายภาพ"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6D7B9] bg-white text-[#1F1A17] transition-colors hover:bg-[#F7F1E5]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <Image
                src={src}
                width={width}
                height={height}
                alt={alt}
                quality={90}
                sizes="95vw"
                className="mx-auto h-auto max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
