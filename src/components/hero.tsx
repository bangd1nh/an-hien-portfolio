"use client";

import Image from "next/image";

import { HashLink } from "@/components/hash-link";
import { T, useLang } from "@/components/lang";
import { Use } from "@/components/sprite";
import { vars } from "@/lib/css";
import { profile } from "@/data/portfolio";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="top" aria-label={profile.name}>
      <span className="bubble b1" data-par="0.16" aria-hidden="true" />
      <span className="bubble b2" data-par="-0.12" aria-hidden="true" />
      <span className="streaks" aria-hidden="true" />
      <span className="pixels px-hero" aria-hidden="true" />
      <div className="wrap hero-meta mono">
        <span className="chip glass">Portfolio · 2026</span>
        <T k="hero.role" className="chip glass" />
        <T k="hero.place" className="chip glass" />
      </div>
      <div className="wrap">
        <div className="stage">
          <div className="arch" data-par="0.10" aria-hidden="true" />
          <div className="lit" id="lit" aria-hidden="true">
            <span className="beam" />
            <span className="lamp" />
            <span className="halo" />
            <span className="floor" />
          </div>
          <Use id="ast" className="ast" />
          <h1 className="name" data-par="-0.18" aria-label={profile.name}>
            <span className="ln sm" aria-hidden="true">
              <span className="ch" style={vars({ "--i": 0 })}>Nguyễn</span> <span className="ch" style={vars({ "--i": 1 })}>Ngọc</span>
              <span className="ch yr" style={vars({ "--i": 2 })}>
                <span className="sel">{profile.year}</span>
                <Use id="cur" className="cur" />
              </span>
            </span>
            <span className="ln big" aria-hidden="true">
              <span className="ch" style={vars({ "--i": 3 })}>A</span>
              <span className="ch" style={vars({ "--i": 4 })}>n</span>
              <span className="ch sp" style={vars({ "--i": 4 })}>&nbsp;</span>
              <span className="ch" style={vars({ "--i": 5 })}>H</span>
              <span className="ch" style={vars({ "--i": 6 })}>i</span>
              <span className="ch" style={vars({ "--i": 7 })}>ê</span>
              <span className="ch" style={vars({ "--i": 8 })}>n</span>
              <span className="ch dot" style={vars({ "--i": 9 })}>.</span>
            </span>
          </h1>
          <HashLink id="contact" className="avail mono">
            <i aria-hidden="true" />
            <T k="hero.avail" />
          </HashLink>
          <Use id="star" className="star st-hero" />
          <figure className="portrait" data-par="0.06" style={{ margin: 0 }}>
            <Image src="/images/portrait.png" alt={t("aria.portrait")} width={550} height={923} priority sizes="(max-width: 720px) 62vw, 470px" />
            <div className="tagname" aria-hidden="true">
              <b>{profile.nameUpper}</b>
              <T k="hero.tag2" />
            </div>
          </figure>
        </div>
      </div>
      <div className="hero-foot">
        <div className="wrap hf">
          <T k="hero.tag" as="p" className="tagline" />
          <span className="cue mono">
            <T k="hero.cue" /> <i />
          </span>
        </div>
      </div>
    </section>
  );
}
