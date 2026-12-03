import type { SVGProps } from "react";

export function LotusEmblem({
  className = "w-14 h-14",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Outer halo arc */}
      <path
        d="M16 46C16 28 26.5 14 40 14C53.5 14 64 28 64 46"
        stroke="#D4AF37"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {/* Center petal */}
      <path
        d="M40 12C33.5 22 31.5 31.5 40 45C48.5 31.5 46.5 22 40 12Z"
        fill="#9A3412"
        stroke="#D4AF37"
        strokeWidth="1.3"
      />
      {/* Inner left & right petals */}
      <path
        d="M36 44C26 35.5 20.5 26 22 17.5C30 21 34.5 31 36 44Z"
        fill="#C59638"
        fillOpacity="0.22"
        stroke="#9A3412"
        strokeWidth="1.2"
      />
      <path
        d="M44 44C54 35.5 59.5 26 58 17.5C50 21 45.5 31 44 44Z"
        fill="#C59638"
        fillOpacity="0.22"
        stroke="#9A3412"
        strokeWidth="1.2"
      />
      {/* Outer left & right petals */}
      <path
        d="M32 46.5C20 44.5 13 38 11 29.5C20 30.5 27.5 36.5 32 46.5Z"
        fill="#D4AF37"
        fillOpacity="0.3"
        stroke="#C59638"
        strokeWidth="1.2"
      />
      <path
        d="M48 46.5C60 44.5 67 38 69 29.5C60 30.5 52.5 36.5 48 46.5Z"
        fill="#D4AF37"
        fillOpacity="0.3"
        stroke="#C59638"
        strokeWidth="1.2"
      />
      {/* Sacred lotus base */}
      <path
        d="M20 51C28 47.5 52 47.5 60 51C53 55.5 27 55.5 20 51Z"
        fill="#9A3412"
        fillOpacity="0.14"
        stroke="#C59638"
        strokeWidth="1.3"
      />
      <circle cx="40" cy="8" r="2.2" fill="#C59638" />
    </svg>
  );
}

export function ThaiDivider({ className = "w-full max-w-xs" }: { className?: string }) {
  return (
    <div className={`mx-auto flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59638]/60 to-[#C59638]" />
      <svg viewBox="0 0 28 20" className="w-7 h-5 shrink-0" fill="none">
        <path
          d="M14 2C11.5 6.5 11.5 11.5 14 16.5C16.5 11.5 16.5 6.5 14 2Z"
          fill="#9A3412"
        />
        <path
          d="M11 16C7 13 4 9.5 4.5 6C8.5 7.5 10.5 11.5 11 16Z"
          fill="#C59638"
          fillOpacity="0.75"
        />
        <path
          d="M17 16C21 13 24 9.5 23.5 6C19.5 7.5 17.5 11.5 17 16Z"
          fill="#C59638"
          fillOpacity="0.75"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C59638]/60 to-[#C59638]" />
    </div>
  );
}

export function CornerFiligree({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const rotationMap = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  }[position];

  const placementMap = {
    "top-left": "top-3 left-3",
    "top-right": "top-3 right-3",
    "bottom-left": "bottom-3 left-3",
    "bottom-right": "bottom-3 right-3",
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${placementMap} ${rotationMap} w-7 h-7 sm:w-9 sm:h-9 text-[#C59638]/70`}
    >
      <path
        d="M2 24V6C2 3.79086 3.79086 2 6 2H24"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M6 16V8C6 6.89543 6.89543 6 8 6H16"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" />
    </svg>
  );
}
