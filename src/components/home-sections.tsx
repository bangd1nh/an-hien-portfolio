"use client";

import { useRef, type ReactNode } from "react";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";

import { HashLink } from "@/components/hash-link";
import { T, useLang } from "@/components/lang";
import { Use } from "@/components/sprite";
import { SKILLS, WORDS, localizeProject } from "@/data/i18n";
import { projects } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";

/* ---------- Mục lục: folder ---------- */
export function Toc() {
  const folders: { no: string; id: string; label: ReactNode }[] = [
    { no: "01.", id: "about", label: <T k="toc.1" /> },
    { no: "02.", id: "education", label: <T k="toc.2" /> },
    { no: "03.", id: "reel", label: <span>Video Content</span> },
    { no: "04.", id: "social", label: <span>Social media &amp; event communication</span> },
    { no: "05.", id: "events", label: <span>Event Experience</span> },
  ];
  return (
    <section className="toc" id="toc" aria-labelledby="toc-h">
      <div className="wrap toc-wrap">
        <div className="toc-win glass rv">
          <T k="toc.h" as="h2" className="sh" />
          <ol className="folders">
            {folders.map((f) => (
              <li key={f.id}>
                <HashLink id={f.id}>
                  <span className="fd">
                    <span className="fd-paper" />
                    <span className="fd-front mono">{f.no}</span>
                  </span>
                  {f.label}
                </HashLink>
              </li>
            ))}
          </ol>
        </div>
        <span className="toc-bar glass rv" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ---------- Giới thiệu: cửa sổ trình duyệt + chữ hiện dần theo cuộn ---------- */
function Words() {
  const { lang } = useLang();
  // *...* bao quanh các từ được tô màu; tính trạng thái "đang trong vùng tô" cho từng token
  const tokens = WORDS[lang].split(/\s+/);
  const flags: boolean[] = [];
  tokens.reduce((hl, raw) => {
    const on = hl || raw.startsWith("*");
    flags.push(on);
    return raw.includes("*") && !(raw.startsWith("*") && raw.indexOf("*", 1) === -1) ? false : on;
  }, false);
  return (
    <p className="big" id="words" data-i18n="">
      {tokens.map((raw, i) => (
        <span key={`${lang}-${i}`} className={`w${flags[i] ? " hl" : ""}`}>
          {raw.replaceAll("*", "")}{" "}
        </span>
      ))}
    </p>
  );
}

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <span className="pixels px-about" aria-hidden="true" />
      <div className="wrap about-grid">
        <h2 className="sh rv" id="about-h">
          <span className="sel"><T k="about.h" /></span>
        </h2>
        <div className="browser rv">
          <div className="bw-bar">
            <i /><i /><i />
            <span className="bw-tab mono">An Hiên · Portfolio</span>
            <span className="bw-plus" aria-hidden="true">+</span>
          </div>
          <div className="bw-addr mono" aria-hidden="true">
            <span>←&nbsp; →&nbsp; ⌂</span>
            <span className="bw-url">anhien.portfolio/gioi-thieu</span>
            <span>☆</span>
          </div>
          <div className="bw-body">
            <p className="hello">Hello, I&apos;m An Hien!</p>
            <Words />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Học vấn & Kỹ năng ---------- */
export function Education() {
  const win = useRef<HTMLDivElement>(null);
  const onWin = (kind: "ok" | "cancel" | "help") => {
    if (kind === "cancel") {
      const el = win.current;
      if (!el) return;
      el.classList.remove("shake");
      void el.offsetWidth;
      el.classList.add("shake");
      return;
    }
    scrollToId(kind === "ok" ? "work" : "contact");
  };
  return (
    <section className="edu" id="education" aria-labelledby="edu-h">
      <div className="wrap">
        <T k="edu.h" as="h2" className="sh rv" />
        <div className="edu-grid">
          <div className="glass edu-card rv">
            <span className="mono edu-yr">
              2024 – <T k="edu.now" />
            </span>
            <T k="edu.school" as="b" className="school" />
            <T k="edu.major" className="major" />
            <Use id="star" className="star st-edu" />
          </div>
          <div className="win rv" id="skillwin" ref={win} role="group" aria-labelledby="win-t">
            <div className="win-bar">
              <span className="mono" id="win-t">skills.txt</span>
              <span aria-hidden="true">— ▢ ✕</span>
            </div>
            <ul className="win-list">
              {(["sk.1", "sk.2", "sk.3", "sk.4", "sk.5", "sk.6"] as const).map((k) => (
                <T key={k} k={k} as="li" />
              ))}
            </ul>
            <div className="win-btns">
              <button type="button" className="retro" onClick={() => onWin("ok")}>Ok</button>
              <button type="button" className="retro" onClick={() => onWin("cancel")}>Cancel</button>
              <button type="button" className="retro" onClick={() => onWin("help")}>Help</button>
            </div>
          </div>
          <Use id="star" className="star st-edu2" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee kỹ năng ---------- */
export function SkillsMarquee() {
  const { lang, t } = useLang();
  const one = (hidden: boolean) =>
    SKILLS[lang].map((s) => (
      <span key={`${hidden}-${s}`} aria-hidden={hidden || undefined}>
        {s}
        <Use id="non" />
      </span>
    ));
  return (
    <section className="skills" aria-label={t("aria.skills")}>
      <div className="marq" id="marq" data-i18n="">
        {one(false)}
        {one(true)}
      </div>
    </section>
  );
}

/* ---------- Dự án chọn lọc: track ngang được ghim ---------- */
const CARD_KEY = ["c1.p", "c2.p", "c3.p", "c4.p"] as const;

export function Work() {
  const { lang } = useLang();
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="work-pin">
        <div className="wrap work-head">
          <div>
            <span className="eyebrow mono">
              <Use id="spark" />
              <T k="work.eye" />
            </span>
            <T k="work.h" as="h2" className="sh" style={{ marginTop: ".6rem" }} />
          </div>
          <T k="menu.work" className="count chip glass mono" />
        </div>
        <div className="track" id="track">
          {projects.map((p, i) => {
            const lp = localizeProject(p, lang);
            return (
              <Link key={p.slug} className="card" href={`/du-an/${p.slug}`} transitionTypes={["project-open"]}>
                <ViewTransition name={`cover-${p.slug}`} share="morph">
                  <div className="ph">
                    <div className="ph-box">
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        fill
                        sizes="(max-width: 760px) 100vw, 480px"
                        style={{ objectFit: "cover", objectPosition: p.cover.position ?? "center" }}
                      />
                    </div>
                    <span className="tag mono">{p.tag}</span>
                  </div>
                </ViewTransition>
                <div className="row">
                  <h3 data-i18n="">{lp.title}</h3>
                  <T k="card.view" className="arrow mono" />
                </div>
                <T k={CARD_KEY[i]} as="p" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

