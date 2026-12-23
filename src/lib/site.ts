// ── 每個新站只改這個檔 ───────────────────────────────────────────
// SITE_URL drives canonical, OG URLs and the sitemap. Preview stage uses
// https://<slug>.designpreview.dev; switch to the client domain at Pre-launch.
export const SITE_URL = "https://washworld-b.designpreview.dev";
export const SITE_SLUG = "washworld-b"; // = repo name = Worker name
export const SITE_NAME = "Washworld";
export const SITE_LANG = "en";
export const HOME_DESCRIPTION =
  "Soft cloth and touchless car washes open 24 hours a day, 7 days a week at five Washworld locations: Richmond, Newton Surrey, Maple Ridge, Abbotsford and Chilliwack. Packages from $16.";
export const OG_IMAGE = "/images/og-image.jpg"; // 1200×630, homepage only

// ── Preview mode（寄給潛在客戶看的 preview）───────────────────────────
// true  = 低解析圖（images-src → 1200px）、到期自動下架、右鍵/拖曳存圖關閉、
//         footer 版權聲明、全站 noindex。
// false = 正式上線：以上全部拿掉，圖片改出高解析。上線時一定要改成 false。
export const PREVIEW_MODE = true;
// 到期日（溫哥華時間，這天結束後下架）。第一次部署時設成「今天 + 14 天」。
// 被拒絕、要提早下架：改成今天以前的日期再部署。
export const PREVIEW_EXPIRES = "2027-01-06";

// Which of Sony's companies built this site → footer credit.
export type BrandKey = "bluluma" | "sonykun" | "swiftlift" | "swiftsite" | "shinya" | "none";
export const BUILT_BY: BrandKey = "sonykun";

export const BRANDS: Record<Exclude<BrandKey, "none">, { name: string; url: string }> = {
  bluluma: { name: "Bluluma Design", url: "https://bluluma.com" },
  sonykun: { name: "Sonykun Design", url: "https://sonykundesign.com" },
  swiftlift: { name: "SwiftLift", url: "https://swiftlift.app" },
  swiftsite: { name: "SwiftSite", url: "https://swiftsite.ca" },
  shinya: { name: "Shinya AI & Digital Solutions", url: "https://shinya.ai" },
};

// Contact form: where enquiries go once the client's Resend is connected.
export const FORM_TO = "info@washworld.ca"; // from the old preview; mail goes out only once the client's own Resend key is set
export const FORM_FROM = "Washworld Website <hello@send.example.com>"; // client's verified Resend domain

// Pages that exist today (used by the sitemap). Menu links to future pages are placeholders.
export const NAV = [{ href: "/", label: "Home" }] as const;
