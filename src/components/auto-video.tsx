"use client";

import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/lib/media";

/** Clip tự phát, tắt tiếng, lặp. Chỉ phát khi nằm trong màn hình; không autoplay nếu bật reduced-motion. */
export function AutoVideo({ src, poster, className = "fill", label }: { src: string; poster: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline autoPlay={!reduce} preload="metadata" aria-label={label} />;
}
