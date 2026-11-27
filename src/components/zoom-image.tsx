"use client";

import { useRef } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

/**
 * Ảnh bấm để phóng to (dùng <dialog> gốc).
 * - Nhãn "Phóng to" luôn hiện trên màn hình cảm ứng và khi focus bàn phím.
 * - Hộp thoại mang tên theo ảnh đang mở; Escape/nút Đóng trả focus về thumbnail.
 */
export function ZoomImage({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className={`group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-periwinkle ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
        <span className="zoom-badge absolute right-2 bottom-2 flex h-9 items-center gap-1.5 rounded-full bg-ink/80 px-3 text-xs font-medium text-white backdrop-blur transition-opacity duration-150 ease-out">
          <ZoomIn className="size-4" aria-hidden />
          Phóng to
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => trigger.current?.focus()}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="zoom-dialog m-auto max-h-[92dvh] max-w-[94vw] bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-md"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="94vw"
          className="max-h-[92dvh] w-auto rounded-2xl object-contain"
        />
        <button
          type="button"
          autoFocus
          onClick={() => dialog.current?.close()}
          className="fixed top-4 right-4 flex size-11 items-center justify-center rounded-full bg-ink/80 text-white backdrop-blur transition-colors duration-150 ease-out hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-periwinkle"
          aria-label="Đóng ảnh phóng to"
        >
          <X className="size-5" />
        </button>
      </dialog>
    </>
  );
}
