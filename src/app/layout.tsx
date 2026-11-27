import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque, Imperial_Script } from "next/font/google";

import { ReelDialog } from "@/components/reel-dialog";
import { SiteNav } from "@/components/site-nav";

import "./globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const script = Imperial_Script({
  variable: "--font-script-face",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${script.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip font-sans">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-navy shadow-xl transition-transform duration-150 ease-out focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle"
        >
          Bỏ qua đến nội dung chính
        </a>
        <SiteNav />
        {/* Landmark main duy nhất cho mọi trang; nhận focus từ skip link */}
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <ReelDialog />
      </body>
    </html>
  );
}
