"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

import type { ReelClip } from "@/data/portfolio";
import { pauseAllVideos } from "@/lib/media";

const SEEK_STEP = 5;

/**
 * Clip inline: hiện poster + nút Phát. Sau khi bấm, dùng điều khiển gốc của
 * trình duyệt (tạm dừng, phát tiếp, tua, phím tắt). Không bao giờ tự phát.
 * Khi một clip bắt đầu phát, mọi video khác trên trang sẽ dừng.
 */
export function ClipPlayer({ clip }: { clip: ReelClip }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Chuyển focus vào video để người dùng bàn phím điều khiển tiếp ngay
  useEffect(() => {
    if (started) video.current?.focus();
  }, [started]);

  // Space do điều khiển gốc xử lý; bổ sung K phát–dừng và ←/→ tua 5 giây
  // (Chrome không tua bằng phím mũi tên trên video inline)
  const onKeyDown = (e: React.KeyboardEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (e.key === "k" || e.key === "K") {
      e.preventDefault();
      if (v.paused || v.ended) v.play().catch(() => {});
      else v.pause();
    } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && v.duration) {
      e.preventDefault();
      const delta = e.key === "ArrowLeft" ? -SEEK_STEP : SEEK_STEP;
      v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + delta));
    }
  };

  const start = () => {
    setStarted(true);
    video.current?.play().catch(() => {});
  };

  return (
    <div className="relative h-full w-full">
      <video
        ref={video}
        src={clip.src}
        poster={clip.poster}
        muted
        playsInline
        preload="metadata"
        controls={started}
        aria-label={clip.project}
        onPlay={(e) => pauseAllVideos(e.currentTarget)}
        onKeyDown={started ? onKeyDown : undefined}
        aria-keyshortcuts={started ? "Space K ArrowLeft ArrowRight" : undefined}
        className="h-full w-full object-contain"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex items-center justify-center bg-ink/20 transition-colors duration-150 ease-out hover:bg-ink/35 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="flex h-12 items-center gap-2 rounded-full bg-white pr-5 pl-2 font-semibold text-navy shadow-lg transition-transform duration-150 ease-out group-active:scale-[0.97]">
            <span className="flex size-8 items-center justify-center rounded-full bg-navy text-white">
              <Play className="ml-0.5 size-4 fill-current" />
            </span>
            Phát
          </span>
          <span className="sr-only">{clip.project}</span>
        </button>
      )}
    </div>
  );
}
