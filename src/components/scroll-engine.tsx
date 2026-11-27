"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { jumpTo, mountScroll } from "@/lib/scroll";

/** Gắn smooth-scroll cho toàn site và đồng bộ lại khi chuyển route. */
export function ScrollEngine() {
  const pathname = usePathname();

  useEffect(() => mountScroll(), []);
  useEffect(() => {
    jumpTo(scrollY);
  }, [pathname]);

  return null;
}
