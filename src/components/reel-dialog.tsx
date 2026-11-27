"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from "lucide-react";

import { reel, type ReelClip } from "@/data/portfolio";
import { pauseAllVideos, usePrefersReducedMotion } from "@/lib/media";

const OPEN_EVENT = "reel:open";
const SEEK_STEP = 5;
/** Tổng chiều cao dành cho tiêu đề + điều khiển quanh khung video */
const CHROME_HEIGHT = "10rem";

type OpenDetail = { ids?: string[] };

/**
 * Nút mở trình phát. Không truyền `clipIds` thì mở cả tuyển tập theo thứ tự
 * trong `reel`; truyền vào thì chỉ phát các clip đó, bắt đầu từ clip đầu tiên.
 */
export function ReelButton({
  clipIds,
  className = "",
  children,
}: {
  clipIds?: string[];
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new CustomEvent<OpenDetail>(OPEN_EVENT, { detail: { ids: clipIds } }))
      }
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-6 font-semibold text-navy transition-[transform,background-color] duration-150 ease-out hover:bg-mist active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-periwinkle ${className}`}
    >
      <span className="flex size-7 items-center justify-center rounded-full bg-navy text-white">
        <Play className="ml-0.5 size-3.5 fill-current" />
      </span>
      {children ?? "Xem reel"}
    </button>
  );
}

function formatTime(seconds: number) {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function resolveClips(ids?: string[]): ReelClip[] {
  if (!ids?.length) return reel;
  const picked = ids.map((id) => reel.find((c) => c.id === id)).filter((c): c is ReelClip => !!c);
  return picked.length ? picked : reel;
}

const iconButton =
  "flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-150 ease-out hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle disabled:pointer-events-none disabled:opacity-30";

/**
 * Trình phát reel. Khung video luôn giữ đúng tỉ lệ của clip (thấy đủ bốn mép),
 * tiêu đề nằm ngay trên khung và điều khiển ngay dưới khung.
 *
 * Bàn phím: Space/K phát–dừng, ←/→ tua 5 giây, Esc đóng.
 * Reduced motion: không tự phát, không tự chuyển clip.
 * Hết clip cuối: hiện "Xem lại" (phát lại đúng danh sách vừa mở) và "Đóng".
 */
export function ReelDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const seek = useRef<HTMLInputElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const replayButton = useRef<HTMLButtonElement>(null);
  const dragging = useRef(false);
  /** Người dùng vừa bấm "Xem lại" → được phát ngay cả khi bật reduced motion */
  const playRequested = useRef(false);
  const reduceMotion = usePrefersReducedMotion();

  const [clips, setClips] = useState<ReelClip[]>(reel);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ current: 0, duration: 0 });
  const [finished, setFinished] = useState(false);

  const clip = clips[index];
  const hasPlaylist = clips.length > 1;

  useEffect(() => {
    const onOpen = (e: Event) => {
      pauseAllVideos();
      setClips(resolveClips((e as CustomEvent<OpenDetail>).detail?.ids));
      setIndex(0);
      setPlaying(false);
      setFinished(false);
      setTime({ current: 0, duration: 0 });
      setOpen(true);
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) playButton.current?.focus();
  }, [open]);

  useEffect(() => {
    if (finished) replayButton.current?.focus();
  }, [finished]);

  // Tự phát mỗi khi mở hoặc đổi clip — trừ khi bật reduced motion
  useEffect(() => {
    if (!open) return;
    if (reduceMotion && !playRequested.current) return;
    playRequested.current = false;
    video.current?.play().catch(() => {});
  }, [open, index, clips, reduceMotion]);

  // Thanh tua chạy mượt bằng rAF, không re-render
  useEffect(() => {
    if (!open) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      const s = seek.current;
      if (v && s && v.duration && !dragging.current) {
        s.value = String(v.currentTime);
        s.style.setProperty("--progress", `${(v.currentTime / v.duration) * 100}%`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const goTo = (next: number) => {
    if (next < 0 || next >= clips.length || next === index) return;
    setPlaying(false);
    setFinished(false);
    setTime({ current: 0, duration: 0 });
    setIndex(next);
  };

  const replay = () => {
    setFinished(false);
    if (index === 0) {
      const v = video.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    } else {
      playRequested.current = true;
      setPlaying(false);
      setTime({ current: 0, duration: 0 });
      setIndex(0);
    }
    playButton.current?.focus();
  };

  const togglePlay = () => {
    const v = video.current;
    if (!v) return;
    setFinished(false);
    if (v.paused || v.ended) v.play().catch(() => {});
    else v.pause();
  };

  const seekTo = (seconds: number) => {
    const v = video.current;
    if (!v || !v.duration) return;
    v.currentTime = Math.min(v.duration, Math.max(0, seconds));
    if (seek.current) {
      seek.current.value = String(v.currentTime);
      seek.current.style.setProperty("--progress", `${(v.currentTime / v.duration) * 100}%`);
    }
    setTime({ current: v.currentTime, duration: v.duration });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (e.key === " " || e.key === "k" || e.key === "K") {
      // Space trên một nút: để nút tự xử lý
      if (e.key === " " && tag === "BUTTON") return;
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      seekTo((video.current?.currentTime ?? 0) + (e.key === "ArrowLeft" ? -SEEK_STEP : SEEK_STEP));
    }
  };

  const ratio = clip.width / clip.height;
  // Chiều rộng khung: vừa màn hình và vừa phần chiều cao còn lại sau tiêu đề + điều khiển
  const frameWidth = `min(100vw - 2rem, 1080px, calc((min(100dvh, 960px) - ${CHROME_HEIGHT}) * ${ratio}))`;

  return (
    <dialog
      ref={dialog}
      aria-label="Trình phát video"
      onKeyDown={onKeyDown}
      onClose={() => {
        setOpen(false);
        setPlaying(false);
        setFinished(false);
        video.current?.pause();
      }}
      className="reel-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-ink"
    >
      {open && (
        <div
          className="flex h-full w-full items-center justify-center px-4 py-2"
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        >
          <div className="flex flex-col" style={{ width: `max(${frameWidth}, min(100vw - 2rem, 20rem))` }}>
            {/* Tiêu đề ngay trên khung */}
            <div className="flex h-11 items-center gap-3">
              <p className="min-w-0 flex-1 truncate text-sm font-medium" aria-live="polite">
                {clip.project}
                {hasPlaylist ? (
                  <span className="ml-2 text-mist/60 tabular-nums">
                    {index + 1}/{clips.length}
                  </span>
                ) : null}
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className={`${iconButton} -mr-2`}
                aria-label="Đóng trình phát"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Khung video đúng tỉ lệ clip */}
            <div
              className="relative mx-auto overflow-hidden rounded-2xl bg-black ring-1 ring-white/10"
              style={{ width: frameWidth, aspectRatio: `${clip.width} / ${clip.height}` }}
            >
              <video
                key={clip.src}
                ref={video}
                src={clip.src}
                poster={clip.poster}
                muted
                playsInline
                preload="auto"
                onClick={togglePlay}
                onPlay={(e) => {
                  pauseAllVideos(e.currentTarget);
                  setPlaying(true);
                }}
                onPause={() => setPlaying(false)}
                onLoadedMetadata={(e) => setTime({ current: 0, duration: e.currentTarget.duration })}
                onTimeUpdate={(e) =>
                  setTime({ current: e.currentTarget.currentTime, duration: e.currentTarget.duration })
                }
                onEnded={() => {
                  setPlaying(false);
                  if (index === clips.length - 1) setFinished(true);
                  else if (!reduceMotion) goTo(index + 1);
                }}
                className="absolute inset-0 h-full w-full cursor-pointer object-contain"
              />
              {finished ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/70 p-3 backdrop-blur-sm">
                  <button
                    ref={replayButton}
                    type="button"
                    onClick={replay}
                    className="flex h-11 w-full max-w-48 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle"
                  >
                    <RotateCcw className="size-4" aria-hidden />
                    Xem lại
                  </button>
                  <button
                    type="button"
                    onClick={() => dialog.current?.close()}
                    className="flex h-11 w-full max-w-48 items-center justify-center rounded-full bg-white/15 px-5 font-semibold text-white transition-colors duration-150 ease-out hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle"
                  >
                    Đóng
                  </button>
                </div>
              ) : !playing && (
                <button
                  type="button"
                  onClick={togglePlay}
                  tabIndex={-1}
                  aria-hidden
                  className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-xl transition-transform duration-150 ease-out active:scale-[0.95]"
                >
                  <Play className="ml-1 size-7 fill-current" />
                </button>
              )}
            </div>

            {/* Điều khiển ngay dưới khung */}
            <div className="mt-2">
              <input
                ref={seek}
                type="range"
                min={0}
                max={time.duration || 0}
                step={0.1}
                defaultValue={0}
                aria-label="Tua video"
                aria-valuetext={`${formatTime(time.current)} trên ${formatTime(time.duration)}`}
                onPointerDown={() => (dragging.current = true)}
                onPointerUp={() => (dragging.current = false)}
                onPointerCancel={() => (dragging.current = false)}
                onInput={(e) => seekTo(Number(e.currentTarget.value))}
                className="reel-seek w-full"
              />
              <div className="flex items-center gap-1">
                <button
                  ref={playButton}
                  type="button"
                  onClick={togglePlay}
                  className={`${iconButton} -ml-2`}
                  aria-label={playing ? "Tạm dừng" : "Phát"}
                  aria-keyshortcuts="Space K"
                >
                  {playing ? (
                    <Pause className="size-5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 size-5 fill-current" />
                  )}
                </button>
                <span className="text-sm text-mist/80 tabular-nums">
                  {formatTime(time.current)} / {formatTime(time.duration)}
                </span>
                {hasPlaylist ? (
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => goTo(index - 1)}
                      disabled={index === 0}
                      className={iconButton}
                      aria-label="Clip trước"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(index + 1)}
                      disabled={index === clips.length - 1}
                      className={`${iconButton} -mr-2`}
                      aria-label="Clip tiếp theo"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
