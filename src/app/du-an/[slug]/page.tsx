import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getProject, profile, projectClipIds, projects, type Deliverable } from "@/data/portfolio";
import { ClipPlayer } from "@/components/clip-player";
import { CoverMedia } from "@/components/cover-media";
import { ProjectCard } from "@/components/project-card";
import { ReelButton } from "@/components/reel-dialog";
import { ThankYou } from "@/components/sections";
import { ZoomImage } from "@/components/zoom-image";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${profile.name}`,
    description: project.summary,
    openGraph: { images: [project.cover.src] },
  };
}

function DeliverableItem({ item }: { item: Deliverable }) {
  if (item.kind === "video") {
    const landscape = item.clip.orientation === "landscape";
    return (
      <figure className={landscape ? "col-span-2" : "col-span-2 sm:col-span-1"}>
        <div
          className="relative overflow-hidden rounded-[1.5rem] bg-navy ring-1 ring-white/15"
          style={{ aspectRatio: `${item.clip.width} / ${item.clip.height}` }}
        >
          <ClipPlayer clip={item.clip} />
        </div>
        <figcaption className="mt-3 text-sm text-mist/75">{item.clip.project}</figcaption>
      </figure>
    );
  }

  const wide = item.width > item.height;
  return (
    // ảnh dọc đứng thành cặp hai cột (cả trên mobile) để thumbnail đều nhau
    <figure className={wide ? "col-span-2" : "col-span-1"}>
      <ZoomImage
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={wide ? "(max-width: 1024px) 100vw, 720px" : "(max-width: 640px) 50vw, 360px"}
        className={`rounded-[1.5rem] bg-white ring-1 ring-white/15 ${wide ? "" : "aspect-[9/16]"}`}
        imgClassName={wide ? "object-contain" : "object-top"}
      />
      {item.label ? (
        <figcaption className="mt-4">
          <p className="font-display font-semibold text-white">{item.label}</p>
          {item.text ? <p className="mt-1 text-mist/80">{item.text}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const clipIds = projectClipIds(project);

  return (
    <>
      <article className="section-bg relative isolate pt-28 pb-24 sm:pt-32 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Link
            href="/#du-an"
            transitionTypes={["project-back"]}
            className="inline-flex min-h-11 items-center gap-2 rounded-full pr-3 text-sm text-mist/80 transition-colors duration-150 hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Tất cả dự án
          </Link>

          <header className="mt-6 max-w-4xl">
            <p className="text-periwinkle">{project.category}</p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,7vw,5.75rem)] leading-[1.02] font-light tracking-tight text-white">
              {project.title}
            </h1>
            <p className="mt-4 text-lg text-mist/80">{project.subtitle}</p>
          </header>

          <ViewTransition name={`cover-${project.slug}`} share="morph">
            <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy sm:aspect-[16/9] lg:aspect-[21/9]">
              <CoverMedia cover={project.cover} priority sizes="(max-width: 1280px) 100vw, 1216px" />
            </div>
          </ViewTransition>

          <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            {/* Vai trò */}
            <section aria-labelledby="vai-tro" className="lg:sticky lg:top-28 lg:self-start">
              <h2 id="vai-tro" className="font-display text-3xl font-medium text-white sm:text-4xl">
                Vai trò
              </h2>
              {project.role.items.includes(project.summary) ? null : (
                <p className="mt-4 max-w-prose leading-relaxed text-mist/85">{project.summary}</p>
              )}

              {project.role.label ? <p className="mt-8 font-semibold text-white">{project.role.label}</p> : null}
              <ul className={`${project.role.label ? "mt-4" : "mt-8"} space-y-4`}>
                {project.role.items.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-mist">
                    <span aria-hidden className="text-periwinkle">
                      ✦
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {clipIds.length ? (
                <ReelButton clipIds={clipIds} className="mt-10 h-14 w-full sm:w-auto">
                  Xem video dự án
                </ReelButton>
              ) : null}
            </section>

            {/* Sản phẩm cuối */}
            <section aria-labelledby="san-pham">
              <h2 id="san-pham" className="font-display text-3xl font-medium text-white sm:text-4xl">
                Sản phẩm cuối
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
                {project.deliverables.map((item, i) => (
                  <DeliverableItem key={i} item={item} />
                ))}
              </div>
            </section>
          </div>

          {/* Dự án tiếp theo */}
          <nav aria-label="Dự án tiếp theo" className="mt-28 border-t border-white/15 pt-12">
            <p className="mb-6 text-mist/70">Dự án tiếp theo</p>
            <div className="max-w-2xl">
              <ProjectCard project={next} aspect="aspect-[16/9]" sizes="(max-width: 768px) 100vw, 672px" />
            </div>
          </nav>
        </div>
      </article>
      <ThankYou />
    </>
  );
}
