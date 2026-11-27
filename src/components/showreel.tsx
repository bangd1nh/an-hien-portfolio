import { reel, videoContent } from "@/data/portfolio";
import { ClipPlayer } from "@/components/clip-player";
import { ReelButton } from "@/components/reel-dialog";
import { SectionHeading } from "@/components/ui";

/** Showreel ngay sau hero: ba clip tự phát không tiếng + nút mở reel. */
export function Showreel() {
  const [landscape, ...portraits] = reel;

  return (
    <section id="video" aria-labelledby="video-title" className="section-bg relative isolate overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeading id="video-title" first="V" rest="ideo content" />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist/85">{videoContent.description}</p>
          </div>
          <ReelButton className="h-14 w-full shrink-0 text-base md:w-auto" />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[1.9fr_1fr_1fr] lg:items-end">
          <figure className="col-span-2 lg:col-span-1">
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-navy ring-1 ring-white/15">
              <ClipPlayer clip={landscape} />
            </div>
            <figcaption className="mt-3 text-sm text-mist/75">{landscape.project}</figcaption>
          </figure>
          {portraits.map((clip) => (
            <figure key={clip.src}>
              <div
                className="relative overflow-hidden rounded-[1.5rem] bg-navy ring-1 ring-white/15"
                style={{ aspectRatio: `${clip.width} / ${clip.height}` }}
              >
                <ClipPlayer clip={clip} />
              </div>
              <figcaption className="mt-3 text-sm text-mist/75">{clip.project}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
