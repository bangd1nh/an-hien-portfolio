"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { scrollToId } from "@/lib/scroll";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  /** id section trên trang chủ; "top" = đầu trang */
  id: string;
  /** chờ (ms) trước khi cuộn, vd. đợi menu mobile đóng */
  delay?: number;
  onNavigate?: () => void;
};

/** Link tới một section của trang chủ: cuộn mượt nếu đang ở trang chủ, ngược lại chuyển route tới /#id. */
export function HashLink({ id, delay = 0, onNavigate, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    onNavigate?.();
    if (pathname === "/") {
      e.preventDefault();
      setTimeout(() => scrollToId(id), delay);
    }
  };
  return <Link {...rest} href={id === "top" ? "/" : `/#${id}`} onClick={handle} />;
}
