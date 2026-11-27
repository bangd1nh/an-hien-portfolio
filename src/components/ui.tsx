import type { ReactNode } from "react";

/** Tiêu đề kiểu Canva: chữ cái đầu viết tay, phần còn lại dùng font display. */
export function SectionHeading({
  first,
  rest,
  id,
  className = "",
}: {
  first: string;
  rest: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-light tracking-tight text-white ${className}`}
    >
      <span className="font-script mr-[0.04em] inline-block align-[-0.08em] text-[1.55em] leading-none font-normal text-white drop-shadow-[0_0_24px_rgb(143_176_255/0.55)]">
        {first}
      </span>
      {rest}
    </h2>
  );
}

export function SectionShell({
  id,
  labelledBy,
  children,
  className = "",
}: {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`section-bg relative isolate overflow-hidden py-24 sm:py-32 ${className}`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">{children}</div>
    </section>
  );
}
