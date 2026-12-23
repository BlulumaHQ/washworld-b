// Every fact on this site comes from Washworld's earlier previews (legacy branch of this repo and of
// washworld-b), which were built from washworld.ca. Nothing here is invented: no reviews, no ratings,
// no counts beyond the source. Addresses only where the source had them.

export const FACTS = {
  name: "Washworld",
  since: 2001,
  phone: "604-507-0829",
  phoneHref: "tel:6045070829",
  email: "info@washworld.ca",
  office: "13231 72 Ave, Surrey BC",
  appStore: "https://apps.apple.com/ca/app/washworld-car-wash/id1522797189",
  googlePlay: "https://play.google.com/store/apps/details?id=com.washworld.carwash",
  facebook: "https://www.facebook.com/canadawashworld",
  instagram: "https://www.instagram.com/washworld.ca/",
  linkedin: "https://www.linkedin.com/company/washworld5/",
};

export type Service = "Touchless" | "Soft Cloth" | "Self-serve" | "Vacuums" | "Polisher" | "Detailing products";

export type Place = {
  slug: string;
  name: string;
  area: string;
  address: string | null;
  services: Service[];
  photo: string;
  alt: string;
  maps: string;
  /** Rough position on the stylised valley map, 0–1000 × 0–400 (west → east). */
  map: [number, number];
};

const m = (q: string) => `https://maps.google.com/?q=${q}`;

export const PLACES: Place[] = [
  { slug: "richmond", name: "Richmond", area: "Richmond", address: null, services: ["Touchless", "Vacuums"], photo: "/images/wash-richmond.webp", alt: "Washworld touchless car wash in Richmond, two blue wash bays under the Washworld sign", maps: m("Washworld+Richmond+BC"), map: [70, 210] },
  { slug: "newton-surrey", name: "Newton, Surrey", area: "Surrey", address: "13231 72 Ave, Surrey BC", services: ["Touchless", "Self-serve", "Vacuums"], photo: "/images/wash-surrey.webp", alt: "Washworld in Newton, Surrey: blue wash bay entrances in front of the office building", maps: m("Washworld+Newton+Surrey+BC"), map: [300, 262] },
  { slug: "maple-ridge", name: "Maple Ridge", area: "Maple Ridge", address: null, services: ["Touchless", "Polisher", "Vacuums"], photo: "/images/wash-maple-ridge.webp", alt: "Washworld Maple Ridge: touchless automatic car wash and polisher with cars in the bays", maps: m("Washworld+Maple+Ridge+BC"), map: [440, 120] },
  { slug: "abbotsford", name: "Abbotsford", area: "Abbotsford", address: null, services: ["Touchless", "Vacuums"], photo: "/images/wash-abbotsford.webp", alt: "Washworld Abbotsford: wash bays on both sides of the pay station on a sunny day", maps: m("Washworld+Abbotsford+BC"), map: [690, 300] },
  { slug: "chilliwack", name: "Chilliwack", area: "Chilliwack", address: "7854 Vedder Rd, Chilliwack BC", services: ["Soft Cloth", "Detailing products", "Vacuums"], photo: "/images/wash-chilliwack.webp", alt: "Washworld Chilliwack: the blue soft cloth automatic building with its detailing products shop", maps: m("Washworld+Chilliwack+BC"), map: [930, 250] },
];

export const SOFT_STEPS = ["Undercarriage Blast", "Presoak", "Wheel Scrub", "Soft Cloth Scrub + Shampoo", "High Pressure Rinse", "Spot Free Rinse", "Dryer", "Tri Foam Conditioner", "Body Shield Wax", "Extreme Shine Foam Arch", "Polish with Foam Cloth"];
export const TOUCH_STEPS = ["Undercarriage Blast", "Presoak", "High Pressure Rinse", "Spot Free Rinse", "Dryer", "Tri Foam Conditioner", "Body Shield Wax", "Extreme Shine Foam Arch"];

export type Pack = { name: string; price: number; tag: string; steps: number; popular?: boolean };
export const PACKAGES: Record<"soft" | "touch", { label: string; steps: string[]; packs: Pack[]; blurb: string; best: string }> = {
  soft: {
    label: "Soft Cloth",
    steps: SOFT_STEPS,
    blurb: "Gentle foam-cloth technology lifts heavier dirt, mud and road film for a fuller, polished finish.",
    best: "Best for heavy dirt, mud and buildup",
    packs: [
      { name: "Basic", price: 16, tag: "Quick Clean", steps: 7 },
      { name: "Better", price: 19, tag: "Great Value", steps: 9 },
      { name: "Best", price: 23, tag: "Premium", steps: 10, popular: true },
      { name: "Best + Polish", price: 26, tag: "Ultimate Finish", steps: 11 },
    ],
  },
  touch: {
    label: "Touchless",
    steps: TOUCH_STEPS,
    blurb: "High-pressure water and premium chemistry. Nothing touches your paint. Fast, safe and ideal for regular upkeep.",
    best: "Best for quick maintenance washes",
    packs: [
      { name: "Basic", price: 16, tag: "Quick Clean", steps: 5 },
      { name: "Better", price: 19, tag: "Best Value", steps: 7, popular: true },
      { name: "Best", price: 23, tag: "Premium Touchless", steps: 8 },
    ],
  },
};

export const BUNDLES = [
  { title: "4 Best + Polish", price: 96, kind: "Soft Cloth", badge: "Best value" },
  { title: "4 No Touch, Best", price: 88, kind: "Touchless", badge: "Touch-free premium" },
  { title: "4 Soft Cloth, Best", price: 84, kind: "Soft Cloth", badge: "Popular" },
  { title: "4 No Touch, Better", price: 72, kind: "Touchless", badge: "Great value" },
  { title: "4 Soft Cloth, Better", price: 68, kind: "Soft Cloth", badge: "Everyday choice" },
];
export const BUNDLE_NOTE = "No Touch bundles are available at Surrey, Maple Ridge, Richmond and Abbotsford.";

export const EXTRAS = [
  { t: "Self-serve bays", d: "Wash it yourself at Newton, Surrey." },
  { t: "Vacuum & shampoo", d: "Finish the inside before you drive off. At every location." },
  { t: "Fragrance spray", d: "One last touch on the way out." },
  { t: "Detailing products", d: "In the shop at Chilliwack." },
];

export const FAQS: [string, string][] = [
  ["What's the difference between soft cloth and touchless?", "Soft cloth gives a deeper, more thorough clean. Touchless is faster, with nothing touching your paint, and is best for lighter dirt."],
  ["Which package should I choose?", "Basic for a quick clean, Better for the best value, Best for premium protection and shine."],
  ["Are you really open 24/7?", "Yes. Every Washworld location is open 24 hours a day, 7 days a week."],
  ["Do you offer vacuums and interior cleaning?", "Yes. Self-serve vacuum, shampoo and fragrance stations are available."],
  ["Do you offer discounts?", "Yes, through promotions and bundle deals in the Washworld app."],
  ["How long does a wash take?", "Just a few minutes, depending on the package."],
];

/** Menu links to pages that aren't built yet (FakeLink). */
export const NAV = [
  { href: "/wash-packages", label: "Wash packages" },
  { href: "/bundle-deals", label: "Bundle deals" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];
