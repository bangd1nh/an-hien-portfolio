// Nội dung được giữ nguyên văn từ file Canva "Portfolio" (DAHalpx0MzI).

export const profile = {
  name: "Nguyễn Ngọc An Hiên",
  nameUpper: "NGUYỄN NGỌC AN HIÊN",
  shortName: "An Hiên",
  role: "Content Social",
  title: "TTS TRUYỀN THÔNG",
  year: "2026",
  phone: "0775528699",
  email: "nguyenngocanhien@gmail.com",
} as const;

export type SectionId = "gioi-thieu" | "hoc-van" | "video" | "social" | "event";

export const toc: { no: string; label: string; id: SectionId }[] = [
  { no: "01.", label: "Giới thiệu bản thân", id: "gioi-thieu" },
  { no: "02.", label: "Học vấn & Kỹ năng", id: "hoc-van" },
  { no: "03.", label: "Video Content", id: "video" },
  { no: "04.", label: "Social media & event communication", id: "social" },
  { no: "05.", label: "Event Experience", id: "event" },
];

export const about = {
  greeting: "Hello, I'm An Hien!",
  paragraphs: [
    "Xin chào, mình là An Hiên, sinh viên ngành Truyền thông Đa phương tiện tại Đại học FPT Đà Nẵng.",
    "Mình yêu thích sáng tạo nội dung, phát triển ý tưởng và kể chuyện thông qua các nền tảng truyền thông số. Trong quá trình học tập, mình đã tham gia các dự án truyền thông với vai trò xây dựng ý tưởng, viết kịch bản, sáng tạo nội dung Facebook, TikTok và hỗ trợ truyền thông sự kiện.",
    "Mình mong muốn tiếp tục học hỏi, phát triển kỹ năng Content Marketing và tích lũy kinh nghiệm thực tế trong môi trường truyền thông chuyên nghiệp.",
  ],
};

export const education = {
  period: "2024 – Hiện tại",
  school: "ĐẠI HỌC FPT ĐÀ NẴNG",
  major: "Chuyên ngành: Truyền thông Đa phương tiện",
};

export const skills = [
  "Sáng tạo nội dung & Viết bài truyền thông",
  "Lập kế hoạch nội dung",
  "Xây dựng ý tưởng & Viết kịch bản",
  "Biên tập video ngắn (CapCut)",
  "Nghiên cứu công chúng mục tiêu",
  "Phân tích hiệu quả truyền thông (KPI)",
];

export type VideoItem = {
  project: string;
  image: string;
  orientation: "landscape" | "portrait";
  /** Dán link TikTok/YouTube vào đây để hiện nút xem video. */
  href?: string;
};

export const videoContent: { description: string; items: VideoItem[] } = {
  description:
    "Tham gia phát triển ý tưởng, xây dựng kịch bản và biên tập video ngắn, tập trung vào nội dung sáng tạo, quảng bá sự kiện và truyền tải giá trị văn hóa đến người trẻ.",
  items: [
    { project: "Dự án “Legacy Sense”", image: "/images/video-legacy-sense.jpg", orientation: "landscape" },
    { project: "Dự án “Đan nón Hồn Thơ”", image: "/images/video-hon-tho-1.jpg", orientation: "portrait" },
    { project: "Dự án “Đan nón Hồn Thơ”", image: "/images/video-hon-tho-2.jpg", orientation: "portrait" },
  ],
};

export const social = {
  description:
    "Tham gia phát triển ý tưởng, viết nội dung và lập kế hoạch truyền thông trên mạng xã hội, góp phần quảng bá sự kiện và tiếp cận công chúng mục tiêu.",
  copywriting: {
    label: "01. COPYWRITING",
    text: "Viết caption và nội dung quảng bá sự kiện trên các nền tảng mạng xã hội.",
    images: ["/images/social-copywriting-1.jpg", "/images/social-copywriting-2.jpg"],
  },
  planning: {
    label: "02. CONTENT PLANNING",
    text: "Tham gia xây dựng kế hoạch nội dung, sắp xếp lịch đăng và định hướng truyền thông theo từng giai đoạn.",
    image: "/images/social-content-plan.png",
  },
};

export const events = {
  description:
    "Tham gia hoạt động truyền thông và hỗ trợ triển khai các sự kiện văn hóa, tích lũy kinh nghiệm trong công tác tổ chức, điều phối và hỗ trợ khách tham dự",
  contributionLabel: "Đóng góp cá nhân",
  items: [
    {
      label: "01. LEGACY SENSE",
      subtitle: "Sự kiện Trải nghiệm đa Văn hóa tại Đại học FPT Đà Nẵng",
      images: ["/images/event-legacy-1.jpg", "/images/event-legacy-2.jpg"],
      contributions: [
        "Hỗ trợ xây dựng agenda và lịch trình chương trình.",
        "Hỗ trợ công tác điều phối phần lễ trong ngày diễn ra sự kiện.",
        "Biên tập video và viết caption TikTok phục vụ truyền thông sự kiện.",
      ],
    },
    {
      label: "02. WORKSHOP HOẠ NÓN",
      subtitle: "Workshop thuộc dự án Đan nón Hồn Thơ",
      images: ["/images/event-workshop-1.jpg", "/images/event-workshop-2.jpg"],
      contributions: [
        "Tham gia xây dựng và triển khai nội dung truyền thông quảng bá workshop.",
        "Hỗ trợ công tác hậu cần trong ngày diễn ra sự kiện.",
        "Đón tiếp, hướng dẫn và hỗ trợ khách tham dự.",
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Showreel — các clip được cắt từ trang "Video content" trong Canva.   */
/* Muốn dùng reel có tiếng: thả file vào public/reel và thêm vào đây.   */
/* ------------------------------------------------------------------ */
export type ReelClip = {
  id: string;
  src: string;
  /** Kích thước thật của file video — dùng để giữ đúng tỉ lệ khung */
  width: number;
  height: number;
  poster: string;
  project: string;
  orientation: "landscape" | "portrait";
};

export const reel: ReelClip[] = [
  { id: "legacy-sense", src: "/reel/legacy-sense.mp4", width: 576, height: 324, poster: "/images/video-legacy-sense.jpg", project: "Dự án “Legacy Sense”", orientation: "landscape" },
  { id: "hon-tho-1", src: "/reel/hon-tho-1.mp4", width: 340, height: 460, poster: "/images/video-hon-tho-1.jpg", project: "Dự án “Đan nón Hồn Thơ”", orientation: "portrait" },
  { id: "hon-tho-2", src: "/reel/hon-tho-2.mp4", width: 340, height: 456, poster: "/images/video-hon-tho-2.jpg", project: "Dự án “Đan nón Hồn Thơ”", orientation: "portrait" },
];

/* ------------------------------------------------------------------ */
/* Dự án chọn lọc — mỗi dự án có trang riêng tại /du-an/[slug]          */
/* ------------------------------------------------------------------ */
export type Deliverable =
  | { kind: "video"; clip: ReelClip }
  | { kind: "image"; src: string; width: number; height: number; alt: string; label?: string; text?: string };

export type Project = {
  slug: string;
  title: string;
  /** Nhóm nội dung theo mục lục Canva */
  category: string;
  subtitle: string;
  summary: string;
  cover: { src: string; width: number; height: number; alt: string; position?: string };
  role: { label?: string; items: string[] };
  deliverables: Deliverable[];
};

export const projects: Project[] = [
  {
    slug: "legacy-sense",
    title: "Legacy Sense",
    category: "Event Experience",
    subtitle: events.items[0].subtitle,
    summary: events.description,
    cover: { src: "/images/event-legacy-2.jpg", width: 820, height: 546, alt: "Đội ngũ Legacy Sense chụp ảnh trước backdrop sự kiện" },
    role: { label: events.contributionLabel, items: events.items[0].contributions },
    deliverables: [
      { kind: "video", clip: reel[0] },
      { kind: "image", src: "/images/event-legacy-1.jpg", width: 820, height: 546, alt: "Toàn cảnh sự kiện Legacy Sense" },
      { kind: "image", src: "/images/event-legacy-2.jpg", width: 820, height: 546, alt: "Đội ngũ Legacy Sense" },
    ],
  },
  {
    slug: "dan-non-hon-tho",
    title: "Đan nón Hồn Thơ",
    category: "Video Content",
    subtitle: "Dự án “Đan nón Hồn Thơ”",
    summary: videoContent.description,
    cover: { src: "/images/video-hon-tho-1.jpg", width: 576, height: 1024, alt: "Video TikTok Đan nón Hồn Thơ", position: "50% 32%" },
    role: { items: [videoContent.description] },
    deliverables: [
      { kind: "video", clip: reel[1] },
      { kind: "video", clip: reel[2] },
    ],
  },
  {
    slug: "social-media",
    title: "Social media & Event Communication",
    category: "Social media & event communication",
    subtitle: `${social.copywriting.label} / ${social.planning.label}`,
    summary: social.description,
    cover: { src: "/images/social-copywriting-2.jpg", width: 472, height: 1021, alt: "Bài đăng mạng xã hội Hồn nón là cố đô", position: "50% 18%" },
    role: { items: [social.copywriting.text, social.planning.text] },
    deliverables: [
      { kind: "image", src: social.copywriting.images[0], width: 427, height: 922, alt: "Bài viết copywriting 1", label: social.copywriting.label, text: social.copywriting.text },
      { kind: "image", src: social.copywriting.images[1], width: 472, height: 1021, alt: "Bài viết copywriting 2" },
      { kind: "image", src: social.planning.image, width: 1072, height: 545, alt: "Bảng kế hoạch nội dung", label: social.planning.label, text: social.planning.text },
    ],
  },
  {
    slug: "workshop-hoa-non",
    title: "Workshop Hoạ nón",
    category: "Event Experience",
    subtitle: events.items[1].subtitle,
    summary: events.description,
    cover: { src: "/images/event-workshop-2.jpg", width: 820, height: 547, alt: "Khách tham dự workshop hoạ nón cầm nón đã vẽ" },
    role: { label: events.contributionLabel, items: events.items[1].contributions },
    deliverables: [
      { kind: "image", src: "/images/event-workshop-1.jpg", width: 820, height: 547, alt: "Khách tham dự đang hoạ nón" },
      { kind: "image", src: "/images/event-workshop-2.jpg", width: 820, height: 547, alt: "Ảnh nhóm tại workshop hoạ nón" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Id các clip thuộc một dự án, theo thứ tự xuất hiện. */
export function projectClipIds(project: Project) {
  return project.deliverables.flatMap((d) => (d.kind === "video" ? [d.clip.id] : []));
}
