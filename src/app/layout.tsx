import type { Metadata, Viewport } from "next";
import { Imperial_Script, Inter, Inter_Tight } from "next/font/google";

import { LanguageProvider } from "@/components/lang";
import { Footer } from "@/components/media-sections";
import { ScrollEngine } from "@/components/scroll-engine";
import { SiteNav } from "@/components/site-nav";
import { Sprite } from "@/components/sprite";

import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "vietnamese"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin", "vietnamese"], weight: ["500", "600"], display: "swap" });
const script = Imperial_Script({ variable: "--font-imperial", subsets: ["latin", "vietnamese"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: "Nguyễn Ngọc An Hiên — Portfolio 2026",
  description:
    "Portfolio Content Social của Nguyễn Ngọc An Hiên — sinh viên Truyền thông Đa phương tiện, Đại học FPT Đà Nẵng.",
  openGraph: {
    title: "Nguyễn Ngọc An Hiên — Portfolio 2026",
    description: "Content Social · Video Content · Social media & Event Communication",
    images: ["/images/portrait.png"],
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#020833",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} ${interTight.variable} ${script.variable}`} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <Sprite />
          <SiteNav />
          {/* Landmark main duy nhất cho mọi trang; nhận focus từ skip link */}
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <ScrollEngine />
        </LanguageProvider>
      </body>
    </html>
  );
}
