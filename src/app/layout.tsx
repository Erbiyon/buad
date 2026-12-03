import type { Metadata, Viewport } from "next";
import { Charm, Noto_Serif_Thai, Sarabun } from "next/font/google";
import { INVITATION } from "@/config/invitation";
import "./globals.css";

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-heading",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-body",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const charm = Charm({
  variable: "--font-charm",
  subsets: ["thai", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const pageTitle = `${INVITATION.headline} | 28 ธันวาคม 2569 ณ ${INVITATION.venue.name}`;
const pageDescription = `${INVITATION.headline} ${INVITATION.dateText} ช่วงเช้า: ปลงผมนาค | ช่วงบ่าย: เดินทางสู่วัด ${INVITATION.venue.fullAddress}`;

export const viewport: Viewport = {
  themeColor: "#9A3412",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "งานบวช",
    "อุปสมบท",
    "บวชนาคคู่",
    "วัดศรีสมบูรณ์",
    "สักงาม",
    "คลองลาน",
    "กำแพงเพชร",
    "28 ธันวาคม 2569",
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${notoSerifThai.variable} ${sarabun.variable} ${charm.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#9A3412]/15 selection:text-[#7C2D12]">
        {children}
      </body>
    </html>
  );
}
