"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { AutoVideo } from "@/components/auto-video";
import { T, useLang } from "@/components/lang";
import { Use } from "@/components/sprite";
import { localizeProject } from "@/data/i18n";
import { events, getProject, profile, reel, social } from "@/data/portfolio";
import { vars } from "@/lib/css";
import { scrollToY } from "@/lib/scroll";

/* ---------- Video content: khung showreel lớn dần + hai clip dọc ---------- */
export function Reel() {
  const main = reel[0];
  return (
    <>
      <section className="reel" id="reel" aria-labelledby="reel-h">
        <div className="reel-pin">
          <h2 className="reel-title" id="reel-title" aria-hidden="true">
            <span className="sc">V</span>ideo content
          </h2>
          <div className="reel-frame" id="reel-frame">
            <div className="ph-box">
              <AutoVideo src={main.src} poster={main.poster} label="Showreel · Legacy Sense" />
              <div className="vf" aria-hidden="true">
                <span className="thirds" />
                <span className="rec"><i />REC</span>
                <span className="tc" id="tc">00:00:00:00</span>
              </div>
            </div>
          </div>
          <div className="wrap reel-label mono">
            <span id="reel-h">Video content · Legacy Sense</span>
            <T k="reel.tool" />
          </div>
        </div>
      </section>
      <div className="wrap">
        <T k="reel.copy" as="p" className="reel-copy rv" />
        <div className="duo">
          {reel.slice(1).map((clip, i) => (
            <figure className="rv" key={clip.id}>
              <div className="ph-box" data-par={i === 0 ? "-0.05" : "0.08"}>
                <AutoVideo src={clip.src} poster={clip.poster} label={`${clip.project} ${i + 1}`} />
              </div>
              <figcaption>
                <T k="reel.p" className="chip glass mono" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------- Social media & Event Communication ---------- */
export function Social() {
  const { lang } = useLang();
  const lp = localizeProject(getProject("social-media")!, lang);
  return (
    <section className="social" id="social" aria-labelledby="social-h">
      <span className="pixels px-social" aria-hidden="true" />
      <div className="wrap">
        <h2 id="social-h" className="sh sh-long rv">
          <span className="sc">S</span>ocial media &amp; <span className="sc">E</span>vent Communication
        </h2>
        <T k="so.lede" as="p" className="lede rv" />
        <div className="social-grid">
          <div className="phones">
            {social.copywriting.images.map((src, i) => (
              <div key={src} className={`ph-box p${i + 1}`} data-par={i === 0 ? "-0.06" : "0.1"}>
                <Image src={src} alt={lp.items[i].alt} fill sizes="(max-width: 820px) 45vw, 280px" style={{ objectFit: "cover", objectPosition: "top" }} />
              </div>
            ))}
          </div>
          <div className="blocks">
            <div className="b rv">
              <span className="chip glass mono">01. Copywriting</span>
              <T k="so.copy" as="p" />
            </div>
            <div className="b rv">
              <span className="chip glass mono">02. Content planning</span>
              <T k="so.plan" as="p" />
              <div className="ph-box plan-ph">
                <Image src={social.planning.image} alt={lp.items[2].alt} fill sizes="(max-width: 820px) 100vw, 560px" style={{ objectFit: "cover" }} />
              </div>
            </div>
            <Link className="so-link mono" href="/du-an/social-media" transitionTypes={["project-open"]}>
              <T k="ev.more" />
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Event Experience: thẻ xếp chồng ---------- */
export function Events() {
  const { lang } = useLang();
  const cards = [
    { slug: "legacy-sense", pill: <span className="chip glass mono">01. Legacy Sense</span>, sub: "c1.p" as const, imgs: events.items[0].images },
    { slug: "workshop-hoa-non", pill: <T k="ev2.pill" className="chip glass mono" />, sub: "e2.sub" as const, imgs: events.items[1].images },
  ];
  return (
    <section className="events" id="events" aria-labelledby="events-h">
      <span className="pixel-arch" aria-hidden="true" />
      <div className="wrap">
        <h2 id="events-h" className="sh rv">
          <span className="sc">E</span>vent Experience
        </h2>
        <T k="ev.lede" as="p" className="lede rv" />
        <div className="stack" id="stack">
          {cards.map((c, k) => {
            const p = getProject(c.slug)!;
            const lp = localizeProject(p, lang);
            return (
              <article className="ev" style={vars({ "--k": k })} key={c.slug}>
                <div className="pics">
                  {c.imgs.map((src, i) => (
                    <div className="ph-box" key={src}>
                      <Image src={src} alt={lp.items[i + (k === 0 ? 1 : 0)].alt} fill sizes="(max-width: 820px) 45vw, 280px" style={{ objectFit: "cover" }} />
                    </div>
                  ))}
                </div>
                <div>
                  {c.pill}
                  <h3 style={{ marginTop: "1rem" }} data-i18n="">{lp.title}</h3>
                  <T k={c.sub} as="p" className="sub" />
                  <T k="ev.contrib" className="contrib mono" />
                  <ul className="spark-list" data-i18n="">
                    {lp.role.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <Link className="ev-link mono" href={`/du-an/${c.slug}`} transitionTypes={["project-open"]}>
                    <T k="ev.more" />
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Thank you / liên hệ ---------- */
function CopyButton({ text, targetId }: { text: string; targetId: string }) {
  const { t } = useLang();
  const [state, setState] = useState<"copy" | "copied" | "selected">("copy");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flash = (k: "copied" | "selected") => {
    setState(k);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("copy"), 1600);
  };
  const select = () => {
    const el = document.getElementById(targetId);
    const sel = getSelection();
    if (!el || !sel) return;
    const r = document.createRange();
    r.selectNodeContents(el);
    sel.removeAllRanges();
    sel.addRange(r);
    flash("selected");
  };
  const onClick = () => {
    try {
      navigator.clipboard.writeText(text).then(() => flash("copied"), select);
    } catch {
      select();
    }
  };
  return (
    <button type="button" className="copy retro" onClick={onClick} data-i18n="">
      {t(state === "copy" ? "ui.copy" : state === "copied" ? "ui.copied" : "ui.selected")}
    </button>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <span className="bubble b3" data-par="0.12" aria-hidden="true" />
      <span className="bubble b4" data-par="-0.1" aria-hidden="true" />
      <span className="streaks st-contact" aria-hidden="true" />
      <div className="wrap contact-in">
        <h2 id="contact-h" className="thanks rv">
          <span className="t1"><span className="sc">T</span>hank</span>
          <span className="t2">
            <span className="sc">Y</span>ou <Use id="spark" className="spark" />
          </span>
        </h2>
        <T k="ct.sub" as="p" className="ct-sub rv" />
        <div className="lines glass rv">
          <div className="line">
            <T k="contact.tel" className="k mono" />
            <a className="v" id="v-tel" href={`tel:${profile.phone}`} style={{ textDecoration: "none" }}>0775 528 699</a>
            <CopyButton text={profile.phone} targetId="v-tel" />
          </div>
          <div className="line">
            <T k="contact.mail" className="k mono" />
            <a className="v" id="v-mail" href={`mailto:${profile.email}`} style={{ textDecoration: "none" }}>{profile.email}</a>
            <CopyButton text={profile.email} targetId="v-mail" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap mono">
        <span>© 2026 {profile.name}</span>
        <a href="#top" style={{ textDecoration: "none" }} onClick={(e) => { e.preventDefault(); scrollToY(0); }}>
          <T k="ft.top" />
        </a>
      </div>
    </footer>
  );
}
