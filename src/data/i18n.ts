import { events, social, skills as skillsVi, education, type Project } from "@/data/portfolio";

export type Lang = "vi" | "en";
export const LANGS: Lang[] = ["vi", "en"];

/*
 * Quy ước trong chuỗi:
 *   ^X     chữ cái X đứng bằng font script (chữ thư pháp mở đầu tiêu đề)
 *   *abc*  nhấn màu periwinkle (thẻ <em>)
 * Tiếng Việt = nội dung gốc từ Canva (portfolio.ts) + phần chữ mới của bản thiết kế.
 */
const vi = {
  "nav.work": "Dự án",
  "nav.reel": "Showreel",
  "nav.events": "Sự kiện",
  "nav.social": "Social",
  "nav.contact": "Liên hệ",
  "menu.work": "4 dự án",
  "menu.events": "2 sự kiện",
  "hero.role": "Content Social · TTS Truyền thông",
  "hero.place": "Đà Nẵng, Việt Nam",
  "hero.tag": "Kể chuyện văn hoá bằng *ngôn ngữ* của người trẻ: kịch bản, video ngắn và những dòng caption đủ ấm để người ta dừng lại.",
  "hero.cue": "Cuộn xuống",
  "hero.tag2": "TTS Truyền thông",
  "hero.avail": "Đang tìm vị trí thực tập Content Marketing",
  "toc.h": "^Mục lục",
  "toc.1": "Giới thiệu bản thân",
  "toc.2": "Học vấn & Kỹ năng",
  "about.h": "^Giới thiệu",
  "edu.h": "^Học vấn & ^Kỹ năng",
  "edu.now": "Hiện tại",
  "edu.school": education.school,
  "edu.major": education.major,
  "sk.1": skillsVi[0],
  "sk.2": skillsVi[1],
  "sk.3": skillsVi[2],
  "sk.4": skillsVi[3],
  "sk.5": skillsVi[4],
  "sk.6": skillsVi[5],
  "work.eye": "Những câu chuyện đã kể",
  "work.h": "^Dự án chọn lọc",
  "card.view": "Xem →",
  "c1.p": "Sự kiện trải nghiệm đa văn hoá tại Đại học FPT Đà Nẵng.",
  "c2.p": "Ý tưởng, kịch bản và biên tập video ngắn về nón lá Huế cho người trẻ.",
  "c3.p": "Copywriting và kế hoạch nội dung theo từng giai đoạn truyền thông.",
  "c4.p": "Truyền thông, hậu cần và đón tiếp khách cho workshop thuộc dự án Hồn Thơ.",
  "reel.tool": "Biên tập: CapCut",
  "reel.copy": "Phát triển ý tưởng, viết kịch bản và biên tập video ngắn, tập trung vào quảng bá sự kiện và truyền tải giá trị văn hoá đến người trẻ.",
  "reel.p": "Dự án “Đan nón Hồn Thơ”",
  "so.lede": social.description,
  "so.copy": social.copywriting.text,
  "so.plan": social.planning.text,
  "ev.lede": events.description,
  "ev.contrib": events.contributionLabel,
  "ev.more": "Xem chi tiết dự án",
  "ev2.pill": "02. Workshop Hoạ nón",
  "e2.sub": "Workshop thuộc dự án Đan nón Hồn Thơ.",
  "ct.sub": "Cùng kể một câu chuyện nhé?",
  "contact.mail": "Email",
  "contact.tel": "Điện thoại",
  "ft.top": "Lên đầu trang ↑",
  "d.back": "Tất cả dự án",
  "d.cat": "Danh mục",
  "d.out": "Sản phẩm",
  "d.video": "video",
  "d.image": "ảnh",
  "d.next": "Dự án tiếp theo",
  "d.role": "Vai trò",
  "d.imgLabel": "Ảnh",
  "aria.nav": "Điều hướng chính",
  "aria.home": "Nguyễn Ngọc An Hiên, về đầu trang",
  "aria.lang": "Ngôn ngữ",
  "aria.open": "Mở menu",
  "aria.close": "Đóng menu",
  "aria.skills": "Kỹ năng",
  "aria.skip": "Bỏ qua đến nội dung chính",
  "aria.portrait": "Chân dung Nguyễn Ngọc An Hiên",
  "ui.copy": "Sao chép",
  "ui.copied": "Đã chép",
  "ui.selected": "Đã chọn",
  "ui.city": "Đà Nẵng",
} as const;

export type DictKey = keyof typeof vi;
type Dict = Record<DictKey, string>;

const en: Partial<Dict> = {
  "nav.work": "Work",
  "nav.reel": "Showreel",
  "nav.events": "Events",
  "nav.social": "Social",
  "nav.contact": "Contact",
  "menu.work": "4 projects",
  "menu.events": "2 events",
  "hero.role": "Content Social · Communications Intern",
  "hero.place": "Da Nang, Vietnam",
  "hero.tag": "Telling cultural stories in the *language* of young people: scripts, short videos and captions warm enough to make people stop.",
  "hero.cue": "Scroll",
  "hero.tag2": "Communications Intern",
  "hero.avail": "Open to Content Marketing internships",
  "toc.h": "^Contents",
  "toc.1": "About me",
  "toc.2": "Education & Skills",
  "about.h": "^About me",
  "edu.h": "^Education & ^Skills",
  "edu.now": "Present",
  "edu.school": "FPT UNIVERSITY DA NANG",
  "edu.major": "Major: Multimedia Communications",
  "sk.1": "Content creation & communication writing",
  "sk.2": "Content planning",
  "sk.3": "Ideation & scriptwriting",
  "sk.4": "Short-video editing (CapCut)",
  "sk.5": "Target audience research",
  "sk.6": "Communication performance analysis (KPI)",
  "work.eye": "Stories already told",
  "work.h": "^Selected work",
  "card.view": "View →",
  "c1.p": "A multicultural experience event at FPT University Da Nang.",
  "c2.p": "Concepts, scripts and short-video editing about the Hue conical hat, made for young audiences.",
  "c3.p": "Copywriting and content plans for each stage of a campaign.",
  "c4.p": "Communications, logistics and guest support for a workshop in the Hồn Thơ project.",
  "reel.tool": "Edited in CapCut",
  "reel.copy": "Developing ideas, writing scripts and editing short videos that promote events and bring cultural values to young audiences.",
  "reel.p": "The “Đan nón Hồn Thơ” project",
  "so.lede": "Developing ideas, writing content and planning social media communications to promote events and reach the right audiences.",
  "so.copy": "Writing captions and promotional content for events across social platforms.",
  "so.plan": "Building content plans, scheduling posts and setting the communication direction for each phase.",
  "ev.lede": "Supporting communications and on-site delivery for cultural events, building hands-on experience in organising, coordinating and looking after guests.",
  "ev.contrib": "My contribution",
  "ev.more": "View project",
  "ev2.pill": "02. Hat Painting Workshop",
  "e2.sub": "A workshop within the Đan nón Hồn Thơ project.",
  "ct.sub": "Shall we tell a story together?",
  "contact.tel": "Phone",
  "ft.top": "Back to top ↑",
  "d.back": "All projects",
  "d.cat": "Category",
  "d.out": "Deliverables",
  "d.image": "image",
  "d.next": "Next project",
  "d.role": "My role",
  "d.imgLabel": "Image",
  "aria.nav": "Main navigation",
  "aria.home": "Nguyen Ngoc An Hien, back to top",
  "aria.lang": "Language",
  "aria.open": "Open menu",
  "aria.close": "Close menu",
  "aria.skills": "Skills",
  "aria.skip": "Skip to main content",
  "aria.portrait": "Portrait of Nguyen Ngoc An Hien",
  "ui.copy": "Copy",
  "ui.copied": "Copied",
  "ui.selected": "Selected",
  "ui.city": "Da Nang",
};

export const dictionaries: Record<Lang, Dict> = { vi, en: { ...vi, ...en } };

/** Đoạn giới thiệu chạy chữ theo cuộn; *...* = từ được tô màu */
export const WORDS: Record<Lang, string> = {
  vi: "Mình là An Hiên, sinh viên Truyền thông Đa phương tiện tại Đại học FPT Đà Nẵng. Mình yêu thích *sáng tạo nội dung,* phát triển ý tưởng và *kể chuyện* qua các nền tảng số, từ kịch bản TikTok đến truyền thông sự kiện.",
  en: "I'm An Hien, a Multimedia Communications student at FPT University Da Nang. I love *creating content,* developing ideas and *telling stories* across digital platforms, from TikTok scripts to event communications.",
};

export const SKILLS: Record<Lang, string[]> = {
  vi: ["Sáng tạo nội dung", "Lập kế hoạch nội dung", "Viết kịch bản", "Biên tập video CapCut", "Nghiên cứu công chúng", "Phân tích KPI"],
  en: ["Content creation", "Content planning", "Scriptwriting", "Video editing in CapCut", "Audience research", "KPI analysis"],
};

/* ---------- Dự án: nội dung tiếng Anh theo slug (tiếng Việt nằm trong portfolio.ts) ---------- */
type ProjectEn = {
  title: string;
  category: string;
  subtitle: string;
  summary: string;
  roleLabel: string;
  role: string[];
  items: { alt: string; text?: string }[];
};

const projectEn: Record<string, ProjectEn> = {
  "legacy-sense": {
    title: "Legacy Sense",
    category: "Event Experience",
    subtitle: "A multicultural experience event at FPT University Da Nang",
    summary: "Supporting communications and on-site delivery for cultural events, building hands-on experience in organising, coordinating and looking after guests.",
    roleLabel: "My contribution",
    role: ["Helped build the agenda and run of show.", "Helped coordinate the ceremony on event day.", "Edited videos and wrote TikTok captions to promote the event."],
    items: [{ alt: "Legacy Sense clip" }, { alt: "Legacy Sense event overview" }, { alt: "The Legacy Sense team" }],
  },
  "dan-non-hon-tho": {
    title: "Đan nón Hồn Thơ",
    category: "Video Content",
    subtitle: "The “Đan nón Hồn Thơ” project",
    summary: "Developing ideas, writing scripts and editing short videos focused on creative content, event promotion and bringing cultural values to young audiences.",
    roleLabel: "My role",
    role: ["Developed video concepts.", "Wrote the scripts.", "Edited short videos in CapCut."],
    items: [{ alt: "TikTok video · part 1" }, { alt: "TikTok video · part 2" }],
  },
  "social-media": {
    title: "Social media & Event Communication",
    category: "Social media",
    subtitle: "Copywriting · Content planning",
    summary: "Developing ideas, writing content and planning social media communications to promote events and reach the right audiences.",
    roleLabel: "My role",
    role: ["Wrote captions and promotional content for events across social platforms.", "Built content plans, scheduled posts and set the communication direction for each phase."],
    items: [
      { alt: "Copywriting post 1", text: "Captions and promotional content for events on social platforms." },
      { alt: "Copywriting post 2" },
      { alt: "Content plan", text: "Content plan, posting schedule and direction for each phase." },
    ],
  },
  "workshop-hoa-non": {
    title: "Hat Painting Workshop",
    category: "Event Experience",
    subtitle: "A workshop within the Đan nón Hồn Thơ project",
    summary: "Supporting communications and on-site delivery for cultural events, building hands-on experience in organising, coordinating and looking after guests.",
    roleLabel: "My contribution",
    role: ["Built and rolled out promotional content for the workshop.", "Supported logistics on event day.", "Welcomed, guided and assisted guests."],
    items: [{ alt: "Guests painting their hats" }, { alt: "Group photo at the workshop" }],
  },
};

const videoAltVi: Record<string, string[]> = {
  "legacy-sense": ["Clip Legacy Sense"],
  "dan-non-hon-tho": ["Video TikTok · phần 1", "Video TikTok · phần 2"],
};

export type LocalizedProject = {
  title: string;
  category: string;
  subtitle: string;
  summary: string;
  roleLabel: string;
  role: string[];
  items: { alt: string; label?: string; text?: string }[];
};

export function localizeProject(p: Project, lang: Lang): LocalizedProject {
  const items = p.deliverables.map((d, i) => {
    if (d.kind === "video") return { alt: videoAltVi[p.slug]?.[i] ?? d.clip.project };
    return { alt: d.alt, label: d.label, text: d.text };
  });
  if (lang === "vi") {
    return {
      title: p.title,
      category: p.category,
      subtitle: p.subtitle,
      summary: p.summary,
      roleLabel: p.role.label ?? vi["d.role"],
      role: p.role.items,
      items,
    };
  }
  const e = projectEn[p.slug];
  return {
    title: e.title,
    category: e.category,
    subtitle: e.subtitle,
    summary: e.summary,
    roleLabel: e.roleLabel,
    role: e.role,
    items: items.map((it, i) => ({ alt: e.items[i].alt, label: it.label, text: e.items[i].text ?? undefined })),
  };
}
