import { addPre, invalidate } from "@/lib/frame";

/* Cuộn mượt theo thời gian (lerp) — chỉ bật trên con trỏ chính xác (chuột), không dùng WebGL. */
let target = 0;
let current = 0;
let ticking = false;
let last = 0;
let smooth = false;
let reduce = false;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

function step(t: number) {
  if (!ticking) return;
  const dt = Math.min(64, t - (last || t));
  last = t;
  current += (target - current) * (1 - Math.exp(-dt / 95));
  if (Math.abs(target - current) < 0.4) {
    current = target;
    ticking = false;
    last = 0;
  }
  window.scrollTo(0, current);
  if (ticking) invalidate();
}

function go(y: number) {
  target = clamp(y, 0, maxScroll());
  if (!ticking) {
    ticking = true;
    invalidate();
  }
}

/** Cuộn tới toạ độ y (mượt nếu có thể). */
export function scrollToY(y: number) {
  if (smooth) go(y);
  else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}

/** Cuộn tới section theo id; chừa chỗ cho nav, trừ các cảnh ghim (work/reel). */
export function sectionY(id: string) {
  if (id === "top") return 0;
  const el = document.getElementById(id);
  if (!el) return null;
  return el.getBoundingClientRect().top + scrollY - (id === "work" || id === "reel" ? 0 : 90);
}

export function scrollToId(id: string) {
  const y = sectionY(id);
  if (y !== null) scrollToY(y);
}

/** Nhảy tức thời (không animation), vd. sau khi chuyển trang. */
export function jumpTo(y: number) {
  ticking = false;
  target = current = y;
  window.scrollTo(0, y);
}

/** Gắn smooth-scroll + đồng bộ vị trí. Trả về hàm dọn dẹp. */
export function mountScroll() {
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  smooth = !reduce && matchMedia("(pointer: fine)").matches;
  target = current = scrollY;
  last = 0;

  const offPre = addPre(step);
  const onScroll = () => {
    if (!ticking) target = current = scrollY;
    invalidate();
  };
  const onResize = () => invalidate();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize, { passive: true });

  const onWheel = (e: WheelEvent) => {
    if (document.documentElement.classList.contains("menu-open")) {
      e.preventDefault();
      return;
    }
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (!ticking) target = current = scrollY;
    go(target + d);
  };
  if (smooth) addEventListener("wheel", onWheel, { passive: false });

  return () => {
    offPre();
    ticking = false;
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onResize);
    removeEventListener("wheel", onWheel);
  };
}
