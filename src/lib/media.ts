import { useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** true khi người dùng bật prefers-reduced-motion (luôn false khi render trên server). */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/** Dừng mọi video đang phát trên trang, trừ video được chỉ định. */
export function pauseAllVideos(except?: HTMLVideoElement | null) {
  document.querySelectorAll("video").forEach((video) => {
    if (video !== except && !video.paused) video.pause();
  });
}
