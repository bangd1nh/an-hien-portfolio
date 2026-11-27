"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type CSSProperties, type ElementType, type ReactNode } from "react";

import { dictionaries, type DictKey, type Lang } from "@/data/i18n";

/* ---------- Store ngôn ngữ: SSR luôn là "vi", client đọc localStorage sau hydrate ---------- */
const KEY = "ah-lang";
let current: Lang | null = null;
const listeners = new Set<() => void>();

function read(): Lang {
  if (current) return current;
  let v: string | null = null;
  try {
    v = localStorage.getItem(KEY);
  } catch {}
  current = v === "en" ? "en" : "vi";
  return current;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function commit(next: Lang) {
  current = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  listeners.forEach((l) => l());
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, read, () => "vi" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    if (next === read()) return;
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      commit(next);
      return;
    }
    // chữ mờ đi rồi hiện lại: chỉ đổi opacity
    root.classList.add("i18n");
    requestAnimationFrame(() => root.classList.add("i18n-out"));
    setTimeout(() => {
      commit(next);
      root.classList.remove("i18n-out");
      setTimeout(() => root.classList.remove("i18n"), 260);
    }, 230);
  }, []);

  const value = useMemo<Ctx>(() => {
    const d = dictionaries[lang];
    return { lang, setLang, t: (k) => d[k] };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error("useLang phải nằm trong LanguageProvider");
  return c;
}

/** ^X → chữ script, *abc* → <em> */
export function rich(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\^(.)|\*([^*]+)\*/gu;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<span key={i++} className="sc">{m[1]}</span>);
    else out.push(<em key={i++}>{m[2]}</em>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

/** Văn bản đã dịch; data-i18n để hiệu ứng crossfade khi đổi ngôn ngữ nhận ra. */
export function T({ k, as, className, style }: { k: DictKey; as?: ElementType; className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  const Tag = as ?? "span";
  return (
    <Tag data-i18n="" className={className} style={style}>
      {rich(t(k))}
    </Tag>
  );
}
