import { useEffect, useRef } from "react";

/**
 * Hero 參考庫 H13–H16 (Dec 20 2026). Reference recipes only — not rules.
 * Each hero is a self-contained demo with sample copy; picked per site by 藝術總監.
 */

export const RECIPE_FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;800&family=Syne:wght@600;800&family=DM+Sans:wght@400;600&family=Barlow+Condensed:wght@600;700&family=Nunito+Sans:wght@400;700&family=Montserrat:wght@500;700;800&display=swap";

export type Recipe = {
  id: string;
  name: string;
  zh: string;
  fits: string;
  avoid: string;
  how: string;
  mobile: string;
  ref: string;
};

export const RECIPES: Recipe[] = [
  {
    id: "H13", name: "Poster Cutout", zh: "海報型去背主角",
    fits: "車、玩具、食物、時裝、salon、有吉祥物或產品的 App", avoid: "牙科、會計、診所",
    how: "去背主角＋一面大膽主色＋品牌名超大字放後面被主角壓住＋資訊散在四角", mobile: "大字撐滿寬度、主角放大出血、側邊小卡收起、文字下加深色漸層",
    ref: "Tyco Developers 轉貼：URBANRA、SYNTH ERA、KIVIT、nordé",
  },
  {
    id: "H14", name: "Sky Field", zh: "天空色塊",
    fits: "地產、建築師、營造、Bluluma Build、旅宿", avoid: "室內為主的生意（沒有天空可用）",
    how: "主角建築在下、上方 60% 是純色天空，巨大標題寫在天空裡；左下按鈕、右下物件小卡、右上小字＋圓頭像", mobile: "標題兩行撐滿寬，建築放大到下半屏，物件小卡移到標題下",
    ref: "Tyco Developers 轉貼：Estate「Homes That Match.」",
  },
  {
    id: "H15", name: "Offset Window", zh: "色塊＋錯位窗口",
    fits: "有分類可展示的生意：旅遊、salon 服務、餐廳菜單、商店分類", avoid: "只有一個產品／服務的網站",
    how: "左邊實色面板，照片窗口往右上偏移破格，標題橫跨面板和照片，下緣 3 張分類卡一半壓在照片上", mobile: "照片在上、面板在下，分類卡改成橫向滑動",
    ref: "Tyco Developers 轉貼：TravelAdvisors",
  },
  {
    id: "H16", name: "Dark Product", zh: "深色產品特寫",
    fits: "App、科技產品、車、名片／精品、NightClerk 深色版", avoid: "要溫暖親切感的生意（家庭、兒童、診所）",
    how: "暗色調產品特寫＋大頁碼 01/04＋側邊直排點點導覽＋scroll 提示＋右下「看影片」卡", mobile: "側邊導覽收起，頁碼縮小放右上，影片卡改到按鈕下",
    ref: "Tyco Developers 轉貼：Innovative Media Watch",
  },
];

function useParallax<T extends HTMLElement>(pairs: [string, number, number][]) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width - 0.5; ty = (e.clientY - b.top) / b.height - 0.5; };
    const loop = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      for (const [sel, kx, ky] of pairs) el.querySelectorAll<HTMLElement>(sel).forEach((n) => { n.style.translate = `${x * kx}px ${y * ky}px`; });
      raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

const stop = (e: React.MouseEvent) => e.preventDefault();

/* ---------------- H13 Poster Cutout ---------------- */
export function H13() {
  const ref = useParallax<HTMLDivElement>([[".h13-word", -26, -12], [".h13-car", 34, 16]]);
  return (
    <div ref={ref} className="rx h13">
      <header className="rx-top"><b className="h13-logo">ROCKETZ</b><nav><a href="#" onClick={stop}>Body Kits</a><a href="#" onClick={stop}>Carbon</a><a href="#" onClick={stop}>Spoilers</a></nav><a className="rx-btn" href="#" onClick={stop}>Shop kits</a></header>
      <div className="h13-word" aria-hidden="true">ROCKETZ</div>
      <img className="h13-car" src="/images/recipe-r32-cut.webp" alt="Silver R32 GT-R with an aero front bumper and carbon vented hood" />
      <div className="h13-sticker">NEW<br />R32 GT-R<br />KIT</div>
      <div className="h13-card"><img src="/images/recipe-r32-hood.webp" alt="Carbon vented hood" /><b>R32 GT-R carbon vented hood</b><span>Pairs with the front bumper shown</span></div>
      <div className="h13-info"><h2>Aero built for the track. Fitted for the street.</h2><p>Body kits, carbon parts and spoilers for JDM builds.</p><div className="rx-btns"><a className="rx-btn light" href="#" onClick={stop}>Shop body kits</a><a className="rx-btn ghost" href="#" onClick={stop}>Find parts for my car</a></div></div>
    </div>
  );
}

/* ---------------- H14 Sky Field ---------------- */
export function H14() {
  const ref = useParallax<HTMLDivElement>([[".h14-title", -18, -8], [".h14-tower", 14, 6]]);
  return (
    <div ref={ref} className="rx h14">
      <header className="rx-top"><nav><a href="#" onClick={stop}>Buy</a><a href="#" onClick={stop}>Rent</a><a href="#" onClick={stop}>Renovate</a></nav><b className="h14-logo">◰ Northline</b><a className="rx-btn dark" href="#" onClick={stop}>Book a viewing</a></header>
      <h2 className="h14-title">Homes built<br />to stand.</h2>
      <div className="h14-meta"><span className="h14-faces"><i /><i /><i /></span><small>Inspected, renovated and listed by one local team</small></div>
      <img className="h14-tower" src="/images/recipe-sky-tower.webp" alt="Tall residential tower with stepped white balconies" />
      <div className="h14-left"><span className="h14-star">✳</span><small>Find a place you'll love to live</small><a className="rx-btn dark" href="#" onClick={stop}>All listings →</a></div>
      <div className="h14-card"><b>Parkside Residences</b><span>2–3 bed condos · move-in spring</span><a className="rx-btn dark sm" href="#" onClick={stop}>Learn more →</a></div>
    </div>
  );
}

/* ---------------- H15 Offset Window ---------------- */
export function H15() {
  const cats: [string, string][] = [["Cut & style", "/images/lume-team.webp"], ["Colour", "/images/lume-front-desk.webp"], ["Treatments", "/images/lume-mirror.webp"]];
  return (
    <div className="rx h15">
      <div className="h15-panel" />
      <header className="rx-top"><b className="h15-logo">STUDIO LUME</b><nav><a href="#" onClick={stop}>Services</a><a href="#" onClick={stop}>Stylists</a><a href="#" onClick={stop}>Prices</a></nav><a className="rx-btn amber" href="#" onClick={stop}>Book now</a></header>
      <div className="h15-window"><img src="/images/lume-mirror.webp" alt="Stylist checking a client's hair in a lit mirror" /></div>
      <div className="h15-info"><h2>Hair that fits<br />your week — booked in a minute.</h2><p>Pick a service, pick a stylist, pick a time. Reminders and rebooking take care of themselves.</p><a className="rx-btn amber" href="#" onClick={stop}>Book your visit</a></div>
      <div className="h15-cats">{cats.map(([t, s]) => <a key={t} href="#" onClick={stop}><img src={s} alt="" /><span>{t}</span></a>)}</div>
      <div className="h15-count">← 01 / 03 →</div>
    </div>
  );
}

/* ---------------- H16 Dark Product ---------------- */
export function H16() {
  const ref = useParallax<HTMLDivElement>([[".h16-photo", 16, 10]]);
  return (
    <div ref={ref} className="rx h16">
      <img className="h16-photo" src="/images/recipe-r32-night.webp" alt="R32 GT-R with an aero kit parked on a wet lot at night" />
      <div className="h16-rail"><span className="on" /><span /><span /><span /><small>Scroll</small></div>
      <header className="rx-top"><b className="h16-logo">RZ</b><nav><a className="on" href="#" onClick={stop}>Welcome</a><a href="#" onClick={stop}>Kits</a><a href="#" onClick={stop}>Fitment</a><a href="#" onClick={stop}>Buy now</a></nav><span className="h16-menu" aria-hidden="true">═</span></header>
      <div className="h16-num">01<small>/ 04</small></div>
      <div className="h16-info"><h2>Built for<br />night runs.</h2><p>The R32 front bumper and carbon vented hood, test-fitted before they ship.</p><a className="rx-btn outline" href="#" onClick={stop}>Shop the kit →</a></div>
      <div className="h16-feats"><div><b>Fitment checked</b><span>Every kit test-fitted</span></div><div><b>Carbon parts</b><span>Real weave, clear coat</span></div></div>
      <a className="h16-video" href="#" onClick={stop}><span><b>How the kit fits</b><small>Watch the 60-second video</small></span><i>▶</i><img src="/images/recipe-r32-cut.webp" alt="" /></a>
    </div>
  );
}

export const RECIPE_CSS = `
.rx{position:relative;height:100%;min-height:560px;overflow:hidden;font-family:"DM Sans",system-ui,sans-serif;color:#fff}
.rx *{box-sizing:border-box}
.rx a{color:inherit;text-decoration:none}
.rx-top{position:absolute;inset:0 0 auto;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:20px clamp(20px,4vw,56px)}
.rx-top nav{display:flex;gap:24px;font-size:15px;font-weight:600}
.rx-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;font-weight:700;font-size:15px;background:#fff;color:#111!important}
.rx-btn.ghost{background:transparent;color:#fff!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.75)}
.rx-btn.dark{background:#111;color:#fff!important}
.rx-btn.sm{min-height:36px;padding:0 14px;font-size:13px}
.rx-btn.amber{background:#f5a524;color:#1d1300!important;border-radius:6px;font-family:"Barlow Condensed",sans-serif;font-size:18px;letter-spacing:.02em}
.rx-btn.outline{background:transparent;color:#fff!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.8)}
.rx-btns{display:flex;gap:12px;flex-wrap:wrap}
/* H13 */
.h13{background:radial-gradient(120% 90% at 70% 60%,#ff3a3f,#e71e25 38%,#7a0a0e);font-family:Archivo,sans-serif}
.h13-logo{font:400 26px Anton,sans-serif;letter-spacing:.04em}
.h13-word{position:absolute;inset:9% 0 auto;text-align:center;font:400 clamp(90px,21vw,400px)/.86 Anton,Impact,sans-serif;color:#140304;white-space:nowrap}
.h13-car{position:absolute;right:-4%;bottom:-3%;width:min(56%,1040px);z-index:3;filter:drop-shadow(0 40px 40px rgba(0,0,0,.45))}
.h13-sticker{position:absolute;left:46%;top:44%;z-index:5;width:88px;height:88px;border-radius:50%;background:#fff;color:#e71e25;display:grid;place-items:center;text-align:center;font:800 12px/1.1 Archivo,sans-serif;transform:rotate(-14deg)}
.h13-card{position:absolute;right:clamp(20px,3vw,48px);top:96px;z-index:5;width:210px;background:rgba(11,11,11,.85);border-radius:14px;padding:10px;font-size:13px}
.h13-card img{width:100%;border-radius:8px;display:block;margin-bottom:8px}
.h13-card b{display:block;font-size:14px}.h13-card span{color:rgba(255,255,255,.7)}
.h13-info{position:absolute;left:clamp(20px,4vw,56px);bottom:clamp(24px,6%,56px);z-index:5;max-width:min(520px,40%)}
.h13-info h2{font:400 clamp(28px,2.8vw,46px)/1.02 Anton,sans-serif;text-transform:uppercase;margin:0 0 10px}
.h13-info p{margin:0 0 18px;color:rgba(255,255,255,.88)}
/* H14 */
.h14{background:linear-gradient(#4f97e6,#6aaeee 60%,#7cb9f0);font-family:"DM Sans",sans-serif}
.h14-logo{font:800 24px Syne,sans-serif;position:absolute;left:50%;transform:translateX(-50%)}
.h14-title{position:absolute;left:clamp(20px,4vw,56px);top:13%;margin:0;font:800 clamp(40px,4.8vw,92px)/.98 Syne,sans-serif;letter-spacing:-.03em;white-space:nowrap;z-index:2}
.h14-meta{position:absolute;right:clamp(20px,4vw,56px);top:15%;display:flex;align-items:center;gap:16px;max-width:330px;z-index:3}
.h14-meta small{font-size:13px;font-weight:600;text-transform:uppercase;line-height:1.3}
.h14-faces{display:flex}.h14-faces i{width:44px;height:44px;border-radius:50%;margin-left:-12px;border:2px solid #6aaeee;background:url(/images/kgr-hero-balconies.webp) center/cover}
.h14-faces i:nth-child(2){background-image:url(/images/kgr-hero-tower.webp)}.h14-faces i:nth-child(3){background-image:url(/images/kgr-site-13.webp)}
.h14-tower{position:absolute;right:9%;bottom:0;width:min(44%,760px);z-index:3}
.h14-left{position:absolute;left:clamp(20px,4vw,56px);bottom:clamp(24px,7%,60px);z-index:5;display:grid;gap:12px;justify-items:start;max-width:200px}
.h14-left small{font-size:13px;font-weight:600;text-transform:uppercase;line-height:1.3}
.h14-star{font-size:34px;line-height:1}
.h14-card{position:absolute;right:clamp(20px,4vw,56px);bottom:clamp(24px,7%,60px);z-index:5;width:210px;background:#fff;color:#111;border-radius:16px;padding:14px;display:grid;gap:4px;box-shadow:0 20px 40px rgba(0,0,0,.18)}
.h14-card span{font-size:13px;color:#555;margin-bottom:8px}
/* H15 */
.h15{background:#c9dade;font-family:"Nunito Sans",sans-serif}
.h15-panel{position:absolute;left:0;top:0;bottom:0;width:46%;background:#2f6d6d}
.h15 .rx-top{color:#fff}
.h15 .rx-top nav{color:#2f4f4f;margin-left:auto}
.h15-logo{font:700 20px "Barlow Condensed",sans-serif;letter-spacing:.08em}
.h15-window{position:absolute;left:34%;right:clamp(20px,4vw,56px);top:15%;bottom:22%;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.25);z-index:2}
.h15-window img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.h15-info{position:absolute;left:clamp(20px,6vw,90px);top:28%;z-index:4;max-width:min(560px,52%)}
.h15-info h2{font:700 clamp(32px,3.6vw,58px)/1.05 "Nunito Sans",sans-serif;margin:0 0 14px;text-shadow:0 2px 20px rgba(0,0,0,.25)}
.h15-info p{margin:0 0 22px;max-width:380px;font-size:16px}
.h15-cats{position:absolute;left:38%;right:clamp(20px,4vw,56px);bottom:7%;z-index:4;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.h15-cats a{position:relative;height:clamp(100px,15vh,150px);overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.25)}
.h15-cats img{width:100%;height:100%;object-fit:cover;filter:brightness(.7)}
.h15-cats span{position:absolute;left:14px;bottom:12px;font-weight:700;font-size:17px}
.h15-count{position:absolute;left:clamp(20px,6vw,90px);bottom:9%;z-index:4;font-size:14px;letter-spacing:.2em}
/* H16 */
.h16{background:#1b1c20;font-family:Montserrat,sans-serif}
.h16-photo{position:absolute;right:-3%;top:0;width:72%;height:100%;object-fit:cover;object-position:60% 50%;mask:linear-gradient(90deg,transparent,#000 35%);opacity:.92}
.h16::after{content:"";position:absolute;inset:0;background:radial-gradient(80% 80% at 20% 50%,rgba(27,28,32,.9),transparent 70%);pointer-events:none}
.h16-rail{position:absolute;left:0;top:0;bottom:0;width:64px;border-right:1px solid rgba(255,255,255,.08);z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
.h16-rail span{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.45)}
.h16-rail span.on{width:14px;height:14px;background:transparent;box-shadow:inset 0 0 0 1.5px #fff}
.h16-rail small{position:absolute;bottom:40px;writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.7}
.h16 .rx-top{padding-left:96px}
.h16-logo{font:800 22px Montserrat,sans-serif}
.h16 .rx-top nav{font-size:13px;font-weight:500;opacity:.85}
.h16 .rx-top nav a.on{border-bottom:2px solid #fff}
.h16-menu{font-size:22px}
.h16-num{position:absolute;right:clamp(20px,6%,90px);top:22%;z-index:5;font:700 clamp(44px,4.6vw,72px)/1 Montserrat,sans-serif}
.h16-num small{font-size:14px;opacity:.6;vertical-align:top;margin-left:6px}
.h16-info{position:absolute;left:clamp(96px,10vw,160px);top:26%;z-index:5;max-width:min(440px,40%)}
.h16-info h2{font:700 clamp(34px,3.8vw,60px)/1.05 Montserrat,sans-serif;margin:0 0 16px;letter-spacing:-.01em}
.h16-info p{margin:0 0 24px;color:rgba(255,255,255,.75);font-size:16px}
.h16-feats{position:absolute;left:clamp(96px,10vw,160px);bottom:clamp(24px,6%,48px);z-index:5;display:flex;gap:48px;font-size:14px}
.h16-feats div{display:grid}.h16-feats span{color:rgba(255,255,255,.6);font-size:13px}
.h16-video{position:absolute;right:0;bottom:0;z-index:6;display:flex;align-items:center;gap:18px;background:rgba(40,42,48,.92);padding:0 0 0 24px;border-top-left-radius:18px;height:clamp(96px,15%,120px)}
.h16-video span{display:grid}.h16-video b{font-size:15px}.h16-video small{font-size:12px;opacity:.65}
.h16-video i{font-style:normal;font-size:24px}
.h16-video img{height:100%;width:180px;object-fit:contain;background:#0e0f12}
@media(max-width:820px){
 .rx{min-height:640px}
 .rx-top nav{display:none}
 .h13-word{font-size:25vw;top:16%}.h13-car{width:118%;right:-20%;bottom:auto;top:30%}.h13-card{display:none}.h13-sticker{left:auto;right:18px;top:16%}
 .h13-info{max-width:none;right:20px;bottom:24px}
 .h14-logo{position:static;transform:none}.h14 .rx-top .rx-btn{display:none}
 .h14-title{font-size:9vw;top:13%}.h14-meta{top:41%;left:20px;right:auto}.h14-tower{width:125%;right:auto;left:50%;transform:translateX(-50%)}.h14-left{display:none}.h14-card{left:20px;right:auto;bottom:20px}
 .h15-panel{width:100%;top:auto;height:66%;bottom:0}.h15-window{left:0;right:0;top:0;bottom:auto;height:34%}.h15-info{top:37%;left:20px;right:20px;max-width:none}.h15-info p{font-size:15px;margin-bottom:16px}.h15 .rx-top .rx-btn{display:none}
 .h15-cats{left:20px;right:0;bottom:20px;display:flex;overflow-x:auto;scroll-snap-type:x mandatory}.h15-cats a{flex:0 0 46%;scroll-snap-align:start;height:96px}.h15-count{display:none}
 .h16-rail{display:none}.h16 .rx-top{padding-left:20px}.h16-photo{width:100%;right:0;height:55%;mask:linear-gradient(0deg,transparent,#000 40%)}.h16::after{background:linear-gradient(0deg,#1b1c20 45%,transparent 75%)}
 .h16-num{top:84px;bottom:auto;right:20px;font-size:40px}.h16-info{left:20px;right:20px;top:auto;bottom:150px;max-width:none}.h16-feats{display:none}.h16-video{left:20px;right:20px;bottom:20px;border-radius:14px;height:84px}.h16-video img{width:110px}
}
@media (prefers-reduced-motion:reduce){.rx *{transition:none!important;animation:none!important}}
`;
