"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

import { HashLink } from "@/components/hash-link";
import { T, useLang } from "@/components/lang";
import { Use } from "@/components/sprite";
import { vars } from "@/lib/css";
import { addReader, invalidate } from "@/lib/frame";
import { LANGS } from "@/data/i18n";
import { profile } from "@/data/portfolio";

const SPY = ["work", "reel", "events", "social"] as const;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit" });
function subscribeClock(cb: () => void) {
  const id = setInterval(cb, 20000);
  return () => clearInterval(id);
}
const clockNow = () => fmt.format(new Date());

export function SiteNav() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const time = useSyncExternalStore(subscribeClock, clockNow, () => "--:--");
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const activeRef = useRef<string | null>(null);
  const hovering = useRef<HTMLAnchorElement | null>(null);
  const lastY = useRef(0);

  const moveInd = useCallback((a: Element | null) => {
    const el = ind.current;
    if (!el) return;
    if (!a) {
      el.style.opacity = "0";
      return;
    }
    const link = a as HTMLElement;
    el.style.opacity = "1";
    el.style.width = `${link.offsetWidth}px`;
    el.style.transform = `translateX(${link.offsetLeft}px)`;
  }, []);

  const setMenu = useCallback((v: boolean) => {
    openRef.current = v;
    setOpen(v);
    document.documentElement.classList.toggle("menu-open", v);
    if (v) {
      nav.current?.classList.remove("hide");
      setTimeout(() => menu.current?.querySelector("a")?.focus({ preventScroll: true }), 300);
    }
  }, []);

  // thanh tiến độ, ẩn/hiện nav theo hướng cuộn, scroll-spy
  useEffect(() => {
    lastY.current = scrollY;
    return addReader(() => {
      const y = scrollY;
      const vh = innerHeight;
      const line = vh * 0.45;
      let spy: string | null = null;
      for (const id of SPY) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) spy = id;
      }
      const contact = document.getElementById("contact");
      if (!spy && contact && contact.getBoundingClientRect().top < vh * 0.7) spy = "contact";
      const max = document.documentElement.scrollHeight - vh;
      return () => {
        if (bar.current) bar.current.style.transform = `scaleX(${clamp(y / (max || 1), 0, 1)})`;
        const n = nav.current;
        if (n) {
          if (!openRef.current) {
            if (y > 300 && y > lastY.current + 2) n.classList.add("hide");
            else if (y < lastY.current - 2 || y < 300) n.classList.remove("hide");
          }
          n.classList.toggle("scrolled", y > 40);
        }
        lastY.current = y;
        if (spy !== activeRef.current) {
          activeRef.current = spy;
          setActive(spy);
        }
      };
    });
  }, []);

  // chỉ báo trượt trong pill
  useEffect(() => {
    if (!hovering.current) moveInd(pill.current?.querySelector("a.on") ?? null);
  }, [active, lang, pathname, moveInd]);
  useEffect(() => {
    const re = () => moveInd(hovering.current ?? pill.current?.querySelector("a.on") ?? null);
    addEventListener("resize", re);
    document.fonts?.ready.then(re);
    return () => removeEventListener("resize", re);
  }, [moveInd]);

  // Escape đóng menu, resize rộng tự đóng; đổi trang thì đóng
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) {
        setMenu(false);
        burger.current?.focus();
      }
    };
    const rs = () => {
      if (openRef.current && innerWidth > 900) setMenu(false);
    };
    addEventListener("keydown", key);
    addEventListener("resize", rs);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("resize", rs);
      document.documentElement.classList.remove("menu-open");
    };
  }, [setMenu]);
  useEffect(() => {
    invalidate();
  }, [pathname]);

  const on = (id: string) => (active === id ? "on" : undefined);
  const cur = (id: string) => (active === id ? "true" : undefined);
  const items: { id: "work" | "reel" | "events" | "social" | "contact"; label: "nav.work" | "nav.reel" | "nav.events" | "nav.social" | "nav.contact"; sub: string | "menu.work" | "menu.events" }[] = [
    { id: "work", label: "nav.work", sub: "menu.work" },
    { id: "reel", label: "nav.reel", sub: "CapCut" },
    { id: "events", label: "nav.events", sub: "menu.events" },
    { id: "social", label: "nav.social", sub: "Copy · Plan" },
    { id: "contact", label: "nav.contact", sub: "↗" },
  ];

  return (
    <>
      <a className="skip" href="#main" onClick={() => document.getElementById("main")?.focus()}>
        {t("aria.skip")}
      </a>
      <nav className="nav" id="nav" ref={nav} aria-label={t("aria.nav")}>
        <HashLink id="top" className="brand" aria-label={t("aria.home")} onNavigate={() => setMenu(false)}>
          <span className="mark">
            <Use id="non" />
          </span>
          <span className="bt">
            <b>An Hiên</b>
            <small className="mono" id="clock" data-i18n="">
              {t("ui.city")} · {time}
            </small>
          </span>
        </HashLink>
        <div className="pill" id="pill" ref={pill} onMouseLeave={() => { hovering.current = null; moveInd(pill.current?.querySelector("a.on") ?? null); }}>
          <span className="ind" ref={ind} aria-hidden="true" />
          {SPY.map((id) => (
            <HashLink
              key={id}
              id={id}
              className={on(id)}
              aria-current={cur(id)}
              onMouseEnter={(e) => { hovering.current = e.currentTarget; moveInd(e.currentTarget); }}
            >
              <T k={items.find((i) => i.id === id)!.label} />
            </HashLink>
          ))}
          <span className="pbar" ref={bar} aria-hidden="true" />
        </div>
        <div className="right">
          <div className="lang" id="lang" data-lang={lang} role="group" aria-label={t("aria.lang")}>
            <span className="thumb" aria-hidden="true" />
            {LANGS.map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} lang={l} title={l === "vi" ? "Tiếng Việt" : "English"} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <HashLink id="contact" className={`cta${active === "contact" ? " on" : ""}`} aria-current={cur("contact")}>
            <T k="nav.contact" />
            <span className="cta-ic" aria-hidden="true">↗</span>
          </HashLink>
          <button className="burger" id="burger" ref={burger} type="button" aria-expanded={open} aria-controls="menu" aria-label={t(open ? "aria.close" : "aria.open")} onClick={() => setMenu(!open)}>
            <i />
            <i />
          </button>
        </div>
      </nav>

      <div className={`menu${open ? " open" : ""}`} id="menu" ref={menu} inert={!open}>
        <ol>
          {items.map((it, i) => (
            <li key={it.id}>
              <HashLink id={it.id} className={on(it.id)} aria-current={cur(it.id)} style={vars({ "--i": i })} delay={380} onNavigate={() => setMenu(false)}>
                <T k={it.label} />
                <span className="mono" data-i18n="">{it.sub === "menu.work" || it.sub === "menu.events" ? t(it.sub) : it.sub}</span>
              </HashLink>
            </li>
          ))}
        </ol>
        <div className="menu-foot">
          <span className="mono"><T k="contact.mail" /></span>
          <a className="v" href={`mailto:${profile.email}`} style={{ textDecoration: "none" }}>{profile.email}</a>
        </div>
      </div>
    </>
  );
}
