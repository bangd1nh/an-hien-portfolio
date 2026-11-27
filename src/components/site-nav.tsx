"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { profile } from "@/data/portfolio";

const LINKS = [
  { href: "/#video", label: "Showreel" },
  { href: "/#du-an", label: "Dự án" },
  { href: "/#gioi-thieu", label: "Giới thiệu" },
  { href: "/#hoc-van", label: "Học vấn & Kỹ năng" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape đóng menu và trả focus về nút mở menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8" style={{ viewTransitionName: "site-header" }}>
      <nav
        aria-label="Điều hướng chính"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5 transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
          open ? "nav-solid" : scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <Link href="/" className="font-script text-2xl text-white sm:text-3xl">
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-mist/80 transition-colors duration-150 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#lien-he"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-mist sm:inline-flex"
          >
            Liên hệ
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="glass flex size-11 items-center justify-center rounded-full text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Đóng menu" : "Mở menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="nav-solid mx-auto mt-3 max-h-[calc(100svh-6.5rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-3xl p-2 lg:hidden"
      >
        <ul className="flex flex-col">
          {LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-2xl px-4 text-mist transition-colors duration-150 hover:bg-white/10"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="#lien-he"
              onClick={() => setOpen(false)}
              className="mt-1 flex min-h-12 items-center justify-center rounded-2xl bg-white px-4 font-semibold text-navy"
            >
              Liên hệ
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
