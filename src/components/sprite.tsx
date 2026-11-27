/** Sprite SVG dùng chung (nón lá, sao kính, dấu hoa thị, con trỏ, tia sáng) — vẽ bằng inline SVG như bản thiết kế. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="non" viewBox="0 0 120 64">
          <path d="M60 4 L116 56 Q60 64 4 56 Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M41.5 21.2 Q60 24.5 78.5 21.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 35.5 Q60 41 94 35.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 47.6 Q60 55 107 47.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>
        <linearGradient id="gstar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#b9cbff" stopOpacity=".75" />
          <stop offset="1" stopColor="#3d6cf0" stopOpacity=".55" />
        </linearGradient>
        <symbol id="star" viewBox="0 0 100 100">
          <polygon points="50,8 61,37 93,38 68,58 77,90 50,72 23,90 32,58 7,38 39,37" fill="url(#gstar)" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinejoin="round" />
        </symbol>
        <symbol id="ast" viewBox="0 0 40 40">
          <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32" />
          </g>
          <circle cx="20" cy="20" r="3.2" fill="currentColor" />
        </symbol>
        <symbol id="cur" viewBox="0 0 24 24">
          <path d="M4 2.5 10.5 21l2.6-7.6L20.6 11z" fill="#fff" stroke="#020833" strokeWidth="1.2" strokeLinejoin="round" />
        </symbol>
        <symbol id="spark" viewBox="0 0 24 24">
          <path d="M12 1c.9 6 4.6 9.9 11 11-6.4 1.1-10.1 5-11 11-.9-6-4.6-9.9-11-11 6.4-1.1 10.1-5 11-11z" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Use({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#${id}`} />
    </svg>
  );
}
