"use client";

import { useEffect, useRef } from "react";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";

import { AutoVideo } from "@/components/auto-video";
import { T, useLang } from "@/components/lang";
import { Use } from "@/components/sprite";
import { localizeProject } from "@/data/i18n";
import { projects, type Deliverable } from "@/data/portfolio";
import { vars } from "@/lib/css";

const pad = (n: number) => String(n).padStart(2, "0");

function size(d: Deliverable) {
  return d.kind === "video" ? { w: d.clip.width, h: d.clip.height } : { w: d.width, h: d.height };
}

/** Trang chi tiết dự án theo thiết kế: back, chỉ mục, tiêu đề, meta, ảnh bìa 21:9, tóm tắt + vai trò, gallery, dự án tiếp theo. */
export function ProjectDetail({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, [slug]);

  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) return null;
  const lp = localizeProject(p, lang);
  const next = projects[(i + 1) % projects.length];
  const nextTitle = localizeProject(next, lang).title;
  const nv = p.deliverables.filter((d) => d.kind === "video").length;
  const ni = p.deliverables.length - nv;
  // tiếng Anh cần số nhiều (2 videos, 2 images); tiếng Việt giữ nguyên
  const unit = (n: number, k: "d.video" | "d.image") => (lang === "en" && n > 1 ? `${t(k)}s` : t(k));
  const outs = [nv && `${nv} ${unit(nv, "d.video")}`, ni && `${ni} ${unit(ni, "d.image")}`].filter(Boolean).join(" · ");

  return (
    <article className="detail" aria-labelledby="d-h" key={slug}>
      <div className="wrap">
        <div className="d-top d-in" style={vars({ "--i": 0 })}>
          <Link className="back mono" href="/#work" transitionTypes={["project-back"]}>
            <span className="ba" aria-hidden="true">←</span>
            <T k="d.back" />
          </Link>
          <span className="mono d-idx">{pad(i + 1)} / {pad(projects.length)}</span>
        </div>
        <span className="eyebrow mono d-in" style={vars({ "--i": 1 })}>
          <Use id="non" />
          <span data-i18n="">{lp.category}</span>
        </span>
        <h1 className="d-title d-in" id="d-h" ref={title} tabIndex={-1} style={vars({ "--i": 2 })} data-i18n="">
          {lp.title}
        </h1>
        <p className="d-sub d-in" style={vars({ "--i": 3 })} data-i18n="">{lp.subtitle}</p>
        <dl className="d-meta d-in" style={vars({ "--i": 4 })}>
          <div>
            <dt className="mono"><T k="d.cat" /></dt>
            <dd data-i18n="">{lp.category}</dd>
          </div>
          <div>
            <dt className="mono"><T k="d.out" /></dt>
            <dd data-i18n="">{outs}</dd>
          </div>
        </dl>
        <ViewTransition name={`cover-${p.slug}`} share="morph">
          <div className="d-cover">
            <div className="ph-box">
              <Image
                src={p.cover.src}
                alt={p.cover.alt}
                fill
                priority
                sizes="(max-width: 1240px) 100vw, 1240px"
                style={{ objectFit: "cover", objectPosition: p.cover.position ?? "center" }}
              />
            </div>
          </div>
        </ViewTransition>
      </div>

      <div className="wrap d-body">
        <p className="d-sum d-in" style={vars({ "--i": 5 })} data-i18n="">{lp.summary}</p>
        <div className="d-in" style={vars({ "--i": 6 })}>
          <span className="mono d-role-k" data-i18n="">{lp.roleLabel}</span>
          <ol className="d-role" data-i18n="">
            {lp.role.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="wrap d-gallery">
        {p.deliverables.map((d, k) => {
          const { w, h } = size(d);
          const r = w / h;
          const cls = r >= 1.7 ? "wide" : r < 0.9 ? "tall" : "half";
          const it = lp.items[k];
          const caption = it.label ?? it.alt;
          return (
            <figure key={k} className={`${cls} d-in`} style={vars({ "--i": k })}>
              <div className="ph-box ar" style={{ aspectRatio: `${w} / ${h}` }}>
                {d.kind === "video" ? (
                  <AutoVideo src={d.clip.src} poster={d.clip.poster} label={it.alt} />
                ) : (
                  <Image
                    src={d.src}
                    alt={it.alt}
                    fill
                    sizes={cls === "wide" ? "(max-width: 1240px) 100vw, 1240px" : cls === "tall" ? "(max-width: 760px) 90vw, 400px" : "(max-width: 760px) 100vw, 600px"}
                    style={{ objectFit: "cover" }}
                  />
                )}
              </div>
              <figcaption>
                <span className="mono" data-i18n="">{caption}</span>
                {it.text ? <p data-i18n="">{it.text}</p> : null}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <Link className="d-next" href={`/du-an/${next.slug}`} transitionTypes={["project-open"]}>
        <div className="wrap">
          <span className="mono">
            <T k="d.next" /> · {pad(((i + 1) % projects.length) + 1)}
          </span>
          <span className="d-next-t">
            <span data-i18n="">{nextTitle}</span>
            <span className="na" aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
