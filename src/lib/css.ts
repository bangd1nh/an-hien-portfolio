import type { CSSProperties } from "react";

/** Gán CSS custom property trong style, vd. vars({ "--i": 3 }) */
export const vars = (o: Record<string, string | number>) => o as CSSProperties;
