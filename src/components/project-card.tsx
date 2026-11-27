import { ViewTransition } from "react";
import Link from "next/link";

import type { Project } from "@/data/portfolio";
import { CoverMedia } from "@/components/cover-media";

/** Thẻ dự án. Ảnh bìa mang view-transition name để morph sang trang chi tiết. */
export function ProjectCard({
  project,
  sizes = "(max-width: 768px) 100vw, 50vw",
  aspect = "aspect-[4/5] md:aspect-[4/3]",
}: {
  project: Project;
  sizes?: string;
  aspect?: string;
}) {
  return (
    <Link
      href={`/du-an/${project.slug}`}
      transitionTypes={["project-open"]}
      className="group block rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-periwinkle"
    >
      <ViewTransition name={`cover-${project.slug}`} share="morph">
        <div className={`relative overflow-hidden rounded-[1.75rem] bg-navy ${aspect}`}>
          <CoverMedia cover={project.cover} sizes={sizes} hoverZoom />
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-periwinkle">{project.category}</p>
          <h3 className="mt-1 font-display text-2xl leading-tight font-medium text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-mist/75">{project.subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
