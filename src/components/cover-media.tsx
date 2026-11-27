import Image from "next/image";

import type { Project } from "@/data/portfolio";

/**
 * Ảnh bìa dự án lấp đầy khung cha (khung cha quyết định tỉ lệ).
 * - Ảnh ngang: object-cover như bình thường.
 * - Ảnh dọc (bài đăng, video TikTok): đặt trọn ảnh ở giữa, nền là chính ảnh đó
 *   được làm mờ — không phóng ảnh dọc ra khung rộng làm mất chủ thể/ngữ cảnh.
 */
export function CoverMedia({
  cover,
  sizes,
  priority = false,
  hoverZoom = false,
}: {
  cover: Project["cover"];
  sizes: string;
  priority?: boolean;
  hoverZoom?: boolean;
}) {
  const portrait = cover.height > cover.width;
  const zoom = hoverZoom ? "transition-transform duration-300 ease-out group-hover:scale-[1.03]" : "";

  if (!portrait) {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectPosition: cover.position ?? "center" }}
        className={`object-cover ${zoom}`}
      />
    );
  }

  return (
    <>
      <Image
        src={cover.src}
        alt=""
        aria-hidden
        fill
        sizes="40vw"
        className="scale-125 object-cover opacity-60 blur-2xl saturate-150"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/30" />
      <div
        className={`absolute inset-y-0 left-1/2 h-full max-w-full -translate-x-1/2 ${zoom}`}
        style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain drop-shadow-[0_20px_40px_rgb(2_8_51/0.6)]"
        />
      </div>
    </>
  );
}
