"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { profile } from "@/data/portfolio";
import { ReelButton } from "@/components/reel-dialog";
import { usePrefersReducedMotion } from "@/lib/media";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ROWS = [
  { words: ["Portfolio", profile.year], reverse: false, duration: "48s" },
  { words: [profile.nameUpper], reverse: true, duration: "60s" },
  { words: [profile.role, "Video Content"], reverse: false, duration: "52s" },
] as const;

function MarqueeRow({
  words,
  reverse,
  duration,
  tone,
}: {
  words: readonly string[];
  reverse: boolean;
  duration: string;
  tone: "dim" | "lit";
}) {
  const phrase = Array.from({ length: 3 }, () => words).flat();
  const half = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden>
      {phrase.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="px-[0.18em] whitespace-nowrap">{w}</span>
          <span className="px-[0.12em] text-[0.45em] text-periwinkle/70">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="hero-row-par" data-dir={reverse ? "r" : "l"}>
      <div className="hero-row will-change-transform" data-dir={reverse ? "r" : "l"}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"} ${
          tone === "dim" ? "text-outline" : "text-white"
        }`}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {half("a")}
        {half("b")}
      </div>
      </div>
    </div>
  );
}

function MarqueeLayer({ tone }: { tone: "dim" | "lit" }) {
  return (
    <div
      className="font-display flex flex-col gap-[0.06em] text-[clamp(4.25rem,14vw,13rem)] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase short:text-[min(22svh,6.5rem)]!"
    >
      {ROWS.map((row, i) => (
        <MarqueeRow key={i} {...row} tone={tone} />
      ))}
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const sweepRef = useRef<gsap.core.Tween | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  // Nút tạm dừng: dừng chữ chạy, bong bóng, dấu sao và đèn tự quét
  useEffect(() => {
    pausedRef.current = paused;
    if (paused) sweepRef.current?.pause();
    else sweepRef.current?.resume();
  }, [paused]);

  useGSAP(
    () => {
      const el = root.current!;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // --- Spotlight: theo con trỏ, tự quét khi không có chuột ---
      const light = { x: el.clientWidth / 2, y: el.clientHeight * 0.36 };
      const apply = () => {
        el.style.setProperty("--mx", `${light.x}px`);
        el.style.setProperty("--my", `${light.y}px`);
      };
      apply();

      // Reduced motion: đèn đứng yên, không theo chuột, không intro, không parallax
      if (reduce) return;

      const startSweep = () => {
        sweepRef.current?.kill();
        const w = el.clientWidth;
        sweepRef.current = gsap.fromTo(
          light,
          { x: w * 0.3 },
          { x: w * 0.7, duration: 5.5, ease: "sine.inOut", yoyo: true, repeat: -1, onUpdate: apply },
        );
        if (pausedRef.current) sweepRef.current.pause();
      };

      const follow = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        sweepRef.current?.kill();
        sweepRef.current = null;
        const r = el.getBoundingClientRect();
        gsap.to(light, {
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
          onUpdate: apply,
        });
      };
      const leave = () => {
        gsap.to(light, {
          x: el.clientWidth / 2,
          y: el.clientHeight * 0.36,
          duration: 1.2,
          ease: "power2.inOut",
          overwrite: "auto",
          onUpdate: apply,
          onComplete: startSweep,
        });
      };
      el.addEventListener("pointermove", follow);
      el.addEventListener("pointerleave", leave);

      // --- Intro ---
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: startSweep });
      tl.from(".hero-beam", { opacity: 0, duration: 0.15, repeat: 3, yoyo: true, ease: "none" })
        .from(".hero-row", { xPercent: (_i, t: HTMLElement) => (t.dataset.dir === "r" ? 30 : -30), opacity: 0, duration: 1.4, stagger: 0.1 }, 0.2)
        .from(".hero-person", { yPercent: 18, opacity: 0, duration: 1.3 }, 0.45)
        .from(".hero-fg", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.9);

      // --- Parallax khi cuộn ---
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-row-par", { xPercent: (_i, t: HTMLElement) => (t.dataset.dir === "r" ? 12 : -12), ease: "none", scrollTrigger: st });
      gsap.to(".hero-person-par", { yPercent: 10, scale: 1.06, ease: "none", scrollTrigger: st });
      gsap.to(".hero-fg-wrap", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: st });

      return () => {
        el.removeEventListener("pointermove", follow);
        el.removeEventListener("pointerleave", leave);
        sweepRef.current?.kill();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-label="Portfolio 2026 — Nguyễn Ngọc An Hiên"
      data-motion={paused ? "paused" : "running"}
      className="grain relative isolate h-[100svh] min-h-[640px] overflow-hidden short:min-h-0!"
      style={{
        background:
          "radial-gradient(90% 60% at 50% 110%, #3d6cf0 0%, #1636c9 35%, transparent 70%), linear-gradient(180deg, #020833 0%, #061a7a 55%, #1636c9 100%)",
      }}
    >
      {/* Chùm đèn spotlight từ trên xuống */}
      <div
        aria-hidden
        className="hero-beam pointer-events-none absolute inset-0 blur-2xl"
        style={{
          background:
            "conic-gradient(from 180deg at 50% -8%, transparent 158deg, rgb(170 195 255 / 0.22) 170deg, rgb(225 235 255 / 0.42) 180deg, rgb(170 195 255 / 0.22) 190deg, transparent 202deg)",
        }}
      />
      {/* Quầng sáng theo con trỏ */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 36%), rgb(143 176 255 / 0.28), transparent 65%)",
        }}
      />
      {/* Vạch sáng dọc (giống file Canva) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-2/3 w-1/2 opacity-60"
        style={{
          background: "repeating-linear-gradient(90deg, transparent 0 14px, rgb(143 176 255 / 0.28) 14px 18px)",
          maskImage: "radial-gradient(60% 70% at 70% 80%, #000, transparent 70%)",
          WebkitMaskImage: "radial-gradient(60% 70% at 70% 80%, #000, transparent 70%)",
        }}
      />

      {/* Chữ chạy ngang — lớp mờ */}
      <div className="absolute inset-x-0 top-[24%] opacity-70 select-none sm:top-[11%] short:top-[19%]!">
        <MarqueeLayer tone="dim" />
      </div>
      {/* Chữ chạy ngang — lớp được đèn chiếu sáng */}
      <div
        aria-hidden
        className="absolute inset-0 select-none"
        style={{
          maskImage: "radial-gradient(min(360px, 42vw) circle at var(--mx, 50%) var(--my, 36%), #000 10%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(min(360px, 42vw) circle at var(--mx, 50%) var(--my, 36%), #000 10%, transparent 75%)",
        }}
      >
        <div className="absolute inset-x-0 top-[24%] sm:top-[11%] short:top-[19%]!">
          <MarqueeLayer tone="lit" />
        </div>
      </div>

      {/* Người */}
      <div className="hero-person-par pointer-events-none absolute bottom-0 left-1/2 z-10 h-[70%] w-max -translate-x-1/2 origin-bottom sm:h-[86%] short:h-[84%]!">
        <div
          className="hero-person h-full"
          style={{ filter: "drop-shadow(0 0 28px rgb(143 176 255 / 0.35)) drop-shadow(0 30px 40px rgb(2 8 51 / 0.6))" }}
        >
        <Image
          src="/images/portrait.png"
          alt="Chân dung Nguyễn Ngọc An Hiên"
          width={550}
          height={923}
          priority
          sizes="(max-width: 640px) 80vw, 560px"
          className="h-full w-auto max-w-none object-contain"
          style={{
            maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
          }}
        />
        </div>
      </div>

      {/* Bong bóng kính trang trí */}
      <Image
        src="/images/bubble.png"
        alt=""
        width={1000}
        height={1001}
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 z-0 w-72 animate-float opacity-80 sm:w-[26rem]"
      />
      <Image
        src="/images/bubble.png"
        alt=""
        width={1000}
        height={1001}
        aria-hidden
        className="pointer-events-none absolute top-[16%] -right-10 z-0 w-28 animate-float opacity-80 [animation-delay:-3s] sm:w-44"
      />

      {/* Nội dung phía trước */}
      <div className="hero-fg-wrap pointer-events-none absolute inset-0 z-20">
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-8 sm:px-8 sm:pb-12 short:pb-4!">
          <div className="flex items-end justify-between gap-6">
            <div className="relative">
              <div className="hero-fg mb-3 flex items-center gap-3">
                <span className="glass inline-flex rounded-full px-5 py-2 text-sm tracking-wide text-white sm:text-base">
                  {profile.role}
                </span>
                <Image
                  src="/images/asterisk.png"
                  alt=""
                  width={196}
                  height={195}
                  aria-hidden
                  className="w-8 animate-spin-slow sm:w-11 short:hidden"
                />
              </div>
              <h1 className="hero-fg font-script text-[clamp(4.5rem,13vw,10rem)] leading-[0.8] text-white drop-shadow-[0_6px_30px_rgb(2_8_51/0.7)] short:text-[min(22svh,5.5rem)]!">
                Portfolio
              </h1>
              {/* Khung chọn "2026" kiểu công cụ thiết kế */}
              <div className="hero-fg absolute -top-2 left-[62%] hidden sm:block short:left-[72%]!">
                <div className="relative border border-white/80 px-5 py-1 font-display text-2xl tracking-[0.2em] text-white">
                  {profile.year}
                  {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
                    <span key={p} className={`absolute ${p} size-2 rounded-full bg-white`} />
                  ))}
                </div>
                <Image
                  src="/images/cursor.png"
                  alt=""
                  width={795}
                  height={833}
                  aria-hidden
                  className="absolute top-8 -right-8 w-9"
                />
              </div>

            </div>

            <div className="hero-fg pointer-events-auto mb-3 hidden sm:block short:mb-1!">
              <ReelButton className="h-14 px-7 text-base" />
            </div>
          </div>
          {/* Mobile: nút to, dễ chạm bằng ngón cái */}
          <div className="hero-fg pointer-events-auto mt-5 sm:hidden">
            <ReelButton className="h-14 w-full text-base" />
          </div>
        </div>
      </div>

      {/* Tạm dừng chuyển động trang trí (WCAG 2.2.2). Ẩn khi đã bật reduced motion. */}
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          aria-label={paused ? "Tiếp tục chuyển động nền" : "Tạm dừng chuyển động nền"}
          title={paused ? "Tiếp tục chuyển động nền" : "Tạm dừng chuyển động nền"}
          className="glass absolute top-[5.25rem] right-4 z-30 flex size-11 items-center justify-center rounded-full text-white transition-colors duration-150 ease-out hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle sm:top-24 sm:right-8"
        >
          {paused ? <Play className="ml-0.5 size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
        </button>
      )}

      {/* Mờ dần xuống section tiếp theo */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-24 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}
