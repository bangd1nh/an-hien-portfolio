import Image from "next/image";
import { Mail, Phone } from "lucide-react";

import { about, education, profile, projects, skills } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading, SectionShell } from "@/components/ui";

/** Chữ cái viết tay chèn giữa tiêu đề (vd. "Học vấn & kỹ năng"). */
function Sc({ children }: { children: string }) {
  return (
    <span className="font-script mx-[0.04em] inline-block align-[-0.08em] text-[1.55em] leading-none font-normal drop-shadow-[0_0_24px_rgb(143_176_255/0.55)]">
      {children}
    </span>
  );
}

function WindowDots() {
  return (
    <span className="flex gap-1.5" aria-hidden>
      <span className="size-3 rounded-full bg-[#ff5f57]" />
      <span className="size-3 rounded-full bg-[#febc2e]" />
      <span className="size-3 rounded-full bg-[#28c840]" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Dự án chọn lọc                                                      */
/* ------------------------------------------------------------------ */
export function SelectedProjects() {
  return (
    <SectionShell id="du-an" labelledBy="du-an-title">
      <SectionHeading id="du-an-title" first="D" rest="ự án chọn lọc" />
      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
        {projects.map((project, i) => (
          <li key={project.slug} className={i % 2 ? "md:mt-24" : ""}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Giới thiệu                                                           */
/* ------------------------------------------------------------------ */
export function About() {
  return (
    <SectionShell id="gioi-thieu" labelledBy="gioi-thieu-title">
      <Image
        src="/images/pixel-burst.png"
        alt=""
        width={1400}
        height={1378}
        aria-hidden
        className="pointer-events-none absolute -top-10 -left-40 w-[28rem] opacity-25"
      />
      <div className="relative inline-block">
        {/* Khung chọn kiểu công cụ thiết kế */}
        <span aria-hidden className="pointer-events-none absolute -inset-x-4 -inset-y-1 border border-white/70">
          {["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map(
            (p) => (
              <span key={p} className={`absolute ${p} size-3 border border-white/80 bg-ink`} />
            ),
          )}
        </span>
        <SectionHeading id="gioi-thieu-title" first="G" rest="iới thiệu" />
      </div>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Chân dung trong cửa sổ trình duyệt */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="glass overflow-hidden rounded-3xl">
            <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3">
              <WindowDots />
            </div>
            <div
              className="relative aspect-[4/5]"
              style={{ background: "radial-gradient(70% 60% at 50% 35%, #8fb0ff 0%, #3d6cf0 45%, #1636c9 100%)" }}
            >
              <Image
                src="/images/portrait.png"
                alt="Nguyễn Ngọc An Hiên"
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-3 sm:-left-8">
            <p className="bg-navy px-4 py-2 font-display text-lg font-bold tracking-wide text-white shadow-xl sm:text-xl">
              {profile.nameUpper}
            </p>
            <p className="inline-block bg-white px-3 py-1 text-xs font-semibold tracking-[0.2em] text-navy">
              {profile.title}
            </p>
          </div>
        </div>

        {/* Cửa sổ trình duyệt với lời giới thiệu */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl bg-white text-ink shadow-[0_40px_120px_-30px_rgb(61_108_240/0.7)]">
            <div className="flex items-center gap-4 border-b border-ink/10 bg-[#eef1f8] px-5 py-3">
              <WindowDots />
              <span className="flex-1 truncate rounded-full bg-white px-4 py-1 text-xs text-ink/50">
                anhien.portfolio / gioi-thieu
              </span>
            </div>
            <div className="relative px-6 py-10 sm:px-12 sm:py-14">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-10 left-1/3 size-72 rounded-full bg-periwinkle/40 blur-3xl"
              />
              <p className="relative font-script text-5xl text-royal sm:text-6xl">{about.greeting}</p>
              <div className="relative mt-6 space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <Image
            src="/images/laptop.png"
            alt=""
            width={1400}
            height={1138}
            aria-hidden
            className="pointer-events-none absolute -right-6 -bottom-16 hidden w-48 drop-shadow-2xl sm:block lg:-right-16"
          />
        </div>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Học vấn & Kỹ năng                                                   */
/* ------------------------------------------------------------------ */
export function Education() {
  return (
    <SectionShell id="hoc-van" labelledBy="hoc-van-title">
      <SectionHeading
        id="hoc-van-title"
        first="H"
        rest={
          <>
            ọc vấn &{" "}
            {/* giữ "kỹ năng" cùng dòng khi tiêu đề phải ngắt */}
            <span className="whitespace-nowrap">
              <Sc>k</Sc>ỹ năng
            </span>
          </>
        }
      />

      <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr_1fr]">
        {/* Học vấn */}
        <article className="glass rounded-3xl p-7 sm:p-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-periwinkle uppercase">{education.period}</p>
          <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{education.school}</h3>
          <p className="mt-3 text-mist/85">{education.major}</p>
        </article>

        {/* Chân dung */}
        {/* Mobile: học vấn → chân dung → kỹ năng */}
        <div className="relative mx-auto w-full max-w-sm">
          <Image
            src="/images/star-glass-1.png"
            alt=""
            width={524}
            height={532}
            aria-hidden
            className="absolute -top-8 -right-6 z-20 w-24 rotate-12"
          />
          <Image
            src="/images/star-glass-2.png"
            alt=""
            width={523}
            height={503}
            aria-hidden
            className="absolute -bottom-8 -left-8 z-20 w-20 -rotate-12"
          />
          <div className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <div aria-hidden className="absolute top-1/4 left-1/2 size-60 -translate-x-1/2 rounded-full bg-azure/70 blur-3xl" />
            <Image
              src="/images/portrait.png"
              alt="Nguyễn Ngọc An Hiên"
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain object-bottom"
            />
          </div>
          <Image
            src="/images/asterisk.png"
            alt=""
            width={196}
            height={195}
            aria-hidden
            className="absolute right-5 bottom-6 z-20 w-12 drop-shadow-[0_0_18px_rgb(143_176_255/0.6)]"
          />
        </div>

        {/* Kỹ năng */}
        <ul className="glass space-y-1 rounded-3xl p-4 sm:p-5">
          {skills.map((skill, i) => (
            <li key={skill} className="flex items-start gap-4 rounded-2xl px-3 py-3">
              <span className="font-display text-sm font-semibold text-periwinkle tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-mist">{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Thank you                                                           */
/* ------------------------------------------------------------------ */
export function ThankYou() {
  return (
    <section
      id="lien-he"
      aria-labelledby="lien-he-title"
      className="grain relative isolate overflow-hidden py-28 sm:py-40"
      style={{
        background:
          "radial-gradient(80% 60% at 50% 100%, #8fb0ff 0%, #3d6cf0 30%, transparent 70%), linear-gradient(180deg, #020833 0%, #061a7a 50%, #1636c9 100%)",
      }}
    >
      <Image
        src="/images/bubble.png"
        alt=""
        width={1000}
        height={1001}
        aria-hidden
        className="pointer-events-none absolute top-1/4 -left-32 w-80 opacity-80 sm:w-[30rem]"
      />
      <Image
        src="/images/bubble.png"
        alt=""
        width={1000}
        height={1001}
        aria-hidden
        className="pointer-events-none absolute top-10 right-6 w-24 opacity-80 sm:w-36"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-2/3 w-1/2 opacity-60"
        style={{
          background: "repeating-linear-gradient(90deg, transparent 0 14px, rgb(223 232 255 / 0.3) 14px 18px)",
          maskImage: "radial-gradient(60% 70% at 70% 80%, #000, transparent 70%)",
          WebkitMaskImage: "radial-gradient(60% 70% at 70% 80%, #000, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-8">
        <h2
          id="lien-he-title"
         
          className="font-display text-[clamp(4rem,14vw,11rem)] leading-[0.9] font-light tracking-tight text-white"
        >
          {/* giữ nguyên từng chữ khi xuống dòng */}
          <span className="whitespace-nowrap">
            <Sc>T</Sc>hank
          </span>{" "}
          <span className="whitespace-nowrap">
            <Sc>y</Sc>ou
          </span>
        </h2>

        <div className="glass mt-14 flex w-full max-w-md flex-col gap-2 rounded-3xl p-3 text-left">
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-4 rounded-2xl px-4 py-3 text-white transition hover:bg-white/10"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-navy">
              <Phone className="size-4" />
            </span>
            <span className="text-lg tracking-wide tabular-nums">{profile.phone}</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-4 rounded-2xl px-4 py-3 text-white transition hover:bg-white/10"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-navy">
              <Mail className="size-4" />
            </span>
            {/* hiển thị đủ địa chỉ, xuống dòng khi thiếu chỗ */}
            <span className="min-w-0 text-lg [overflow-wrap:anywhere]">{profile.email}</span>
          </a>
        </div>
      </div>

      <p className="relative mt-24 text-center text-sm text-white/70">
        © {profile.year} {profile.name} · {profile.role}
      </p>
    </section>
  );
}
