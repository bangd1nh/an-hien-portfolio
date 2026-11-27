"use client";

import { useEffect, useRef } from "react";

import { useLang } from "@/components/lang";
import { addReader, invalidate } from "@/lib/frame";
import { jumpTo, sectionY } from "@/lib/scroll";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Các cảnh cuộn của trang chủ (không render gì): reveal, manifesto từng chữ, track ngang được ghim,
 * khung showreel lớn dần + timecode, thẻ sự kiện xếp chồng, parallax, followspot.
 * Chỉ transform/opacity; một vòng rAF chung (lib/frame), đọc trước ghi sau.
 */
export function HomeScenes() {
  const { lang } = useLang();
  const relayout = useRef<() => void>(() => {});

  useEffect(() => {
    const $ = (id: string) => document.getElementById(id);
    const work = $("work"), track = $("track"), reel = $("reel"), frame = $("reel-frame"), reelTitle = $("reel-title");
    const about = $("about"), hero = $("top"), lit = $("lit"), tc = $("tc");
    if (!work || !track || !reel || !frame || !reelTitle || !about) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const shortLand = matchMedia("(orientation: landscape) and (max-height: 560px)");
    const cleanups: (() => void)[] = [];

    let pars: HTMLElement[] = [];
    let words: HTMLElement[] = [];
    let evs: HTMLElement[] = [];
    let horizontal = false;
    let shift = 0;
    let litCount = -1;

    /* ----- Reveal: chỉ phần nằm dưới màn hình đầu tiên mới bị ẩn trước ----- */
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.remove("pending");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      document.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) {
          el.classList.add("pending");
          io.observe(el);
        }
      });
      cleanups.push(() => io.disconnect());
    }

    const collect = () => {
      pars = [...document.querySelectorAll<HTMLElement>("[data-par]")];
      words = [...document.querySelectorAll<HTMLElement>("#words .w")];
      evs = [...document.querySelectorAll<HTMLElement>(".ev")];
      litCount = -1;
    };

    const layout = () => {
      collect();
      horizontal = innerWidth > 760 && !shortLand.matches;
      shift = Math.max(0, track.scrollWidth - innerWidth);
      work.style.height = horizontal ? `${innerHeight + shift}px` : "auto";
      if (!horizontal) track.style.transform = "";
      if (reduce) words.forEach((w) => w.classList.add("on"));
      invalidate();
    };
    relayout.current = layout;

    const prog = (r: DOMRect) => clamp(-r.top / (r.height - innerHeight || 1), 0, 1);

    const offRender = addReader(() => {
      if (reduce) return;
      const vh = innerHeight;
      const pr = pars.map((el) => {
        const p = el.parentElement;
        if (!p) return 0;
        const r = p.getBoundingClientRect();
        return r.top + r.height / 2 - vh / 2;
      });
      const mr = about.getBoundingClientRect();
      const wp = prog(work.getBoundingClientRect());
      const rp = prog(reel.getBoundingClientRect());
      const er = evs.map((el) => el.getBoundingClientRect().top);
      const stackOn = innerWidth > 820 && !shortLand.matches;
      return () => {
        pars.forEach((el, i) => {
          el.style.transform = `translate3d(0, ${(pr[i] * Number(el.dataset.par)).toFixed(1)}px, 0)`;
        });
        const mp = clamp((vh * 0.85 - mr.top) / (mr.height * 0.75), 0, 1);
        const n = Math.round(mp * words.length);
        if (n !== litCount) {
          litCount = n;
          words.forEach((w, i) => w.classList.toggle("on", i < n));
        }
        if (horizontal) track.style.transform = `translate3d(${(-wp * shift).toFixed(1)}px, 0, 0)`;
        const g = clamp(rp / 0.7, 0, 1);
        const e = 1 - Math.pow(1 - g, 3);
        frame.style.transform = `scale(${(0.42 + 0.58 * e).toFixed(4)})`;
        frame.style.borderRadius = `${Math.round(999 * (1 - e) + 6)}px`;
        reelTitle.style.transform = `translate3d(0, ${(-e * 60).toFixed(1)}px, 0)`;
        reelTitle.style.opacity = (1 - e * 1.4).toFixed(3);
        evs.forEach((el, i) => {
          if (!stackOn) {
            el.style.transform = "";
            return;
          }
          const next = er[i + 1];
          const s = next === undefined ? 1 : 1 - 0.06 * clamp(1 - (next - vh * 0.12) / (vh * 0.7), 0, 1);
          el.style.transform = `scale(${s.toFixed(4)})`;
        });
      };
    });
    cleanups.push(offRender);

    /* ----- Timecode khung ngắm (25 fps), chỉ chạy khi khung nằm trong màn hình ----- */
    if (tc && !reduce) {
      const t0 = performance.now();
      const p2 = (n: number) => String(n).padStart(2, "0");
      let timer: ReturnType<typeof setInterval> | null = null;
      const tickTc = () => {
        const f = Math.floor((performance.now() - t0) / 40);
        tc.textContent = `${p2(Math.floor(f / 90000) % 24)}:${p2(Math.floor(f / 1500) % 60)}:${p2(Math.floor(f / 25) % 60)}:${p2(f % 25)}`;
      };
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !timer) timer = setInterval(tickTc, 40);
        else if (!e.isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      });
      io.observe(frame);
      cleanups.push(() => {
        io.disconnect();
        if (timer) clearInterval(timer);
      });
    }

    /* ----- Followspot: nghiêng theo con trỏ (lerp trong vòng rAF chung) ----- */
    if (fine && !reduce && lit && hero) {
      const halo = lit.querySelector<HTMLElement>(".halo");
      let rt = 0, rc = 0, ht = 0, hc = 0;
      const offSpot = addReader(() => {
        const moving = Math.abs(rt - rc) > 0.01 || Math.abs(ht - hc) > 0.1;
        if (!moving) return;
        rc += (rt - rc) * 0.08;
        hc += (ht - hc) * 0.08;
        return () => {
          lit.style.transform = `rotate(${rc.toFixed(3)}deg)`;
          if (halo) halo.style.transform = `translate3d(${hc.toFixed(1)}px, 0, 0)`;
          invalidate();
        };
      });
      const move = (e: PointerEvent) => {
        const r = lit.getBoundingClientRect();
        const dx = clamp((e.clientX - (r.left + r.width / 2)) / innerWidth, -1, 1);
        rt = -dx * 9;
        ht = dx * 40;
        invalidate();
      };
      const leave = () => {
        rt = 0;
        ht = 0;
        invalidate();
      };
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        offSpot();
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
      });
    }

    /* ----- Layout + khôi phục vị trí hash (vd. /#reel từ trang chi tiết) ----- */
    layout();
    const hash = location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        const y = sectionY(hash);
        if (y !== null) jumpTo(y);
      });
    }
    addEventListener("resize", layout);
    addEventListener("load", layout);
    shortLand.addEventListener("change", layout);
    document.fonts?.ready.then(layout);
    cleanups.push(() => {
      removeEventListener("resize", layout);
      removeEventListener("load", layout);
      shortLand.removeEventListener("change", layout);
      work.style.height = "";
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  // đổi ngôn ngữ làm đổi số chữ/độ cao: tính lại bố cục
  useEffect(() => {
    relayout.current();
  }, [lang]);

  return null;
}
