import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { NightMap } from "@/components/nightmap";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { FACTS, PLACES } from "@/lib/facts";

// Hero 工廠 v2 — L08 corner caption (words bottom-left, clock readout top-right) · B custom
// "open all night" (valley map at night, river + Hwy 1 + the five marks; cursor scrubs the 24-hour
// clock, sky/traffic change, every pin stays OPEN) · R custom roll-up bay door / headlight beam /
// bay doors part · T split-flap letters / neon flicker / lines slide in · C custom 01/04 counter + arrows.
// Heights (品味總管 §1): phone max(560, min(700, 100svh−header−50)); tablet min(72svh, 660);
// laptop/desktop max(520, min(80svh, 750, 100svh−header−100)).
const HERO_H =
  "h-[max(560px,min(700px,calc(100svh-120px)))] md:h-[min(72svh,660px)] lg:h-[max(520px,min(80svh,750px,calc(100svh-180px)))]";

type Reveal = "none" | "rollup" | "beam" | "part";
type Fx = "flap" | "flicker" | "slide";
type Slide = { key: string; img?: string; alt?: string; pos?: string; reveal: Reveal; fx: Fx; kicker: string; title: string[]; body: string; ctas: ReactNode };
const P = Object.fromEntries(PLACES.map((p) => [p.slug, p]));

const SLIDES: Slide[] = [
  {
    key: "map", reveal: "none", fx: "slide",
    kicker: "Five locations · Richmond to Chilliwack",
    title: ["Every hour", "is open."],
    body: "Five Washworld car washes open 24 hours a day, 7 days a week. Soft cloth or touchless, packages from $16.",
    ctas: (
      <>
        <Magnetic><a href="#stops" className="btn btn-neon">Find the nearest one</a></Magnetic>
        <Magnetic><a href="#menu" className="btn btn-ghost">See the prices</a></Magnetic>
      </>
    ),
  },
  {
    key: "touchless", img: P.abbotsford!.photo, alt: P.abbotsford!.alt, pos: "50% 60%", reveal: "rollup", fx: "flap",
    kicker: "Touchless · Abbotsford",
    title: ["Hands off", "your paint."],
    body: "High-pressure water and premium chemistry. Nothing touches the car. Fast, safe and ideal for regular upkeep.",
    ctas: (
      <>
        <a href="#menu" className="btn btn-neon">Touchless prices</a>
        <a href={P.abbotsford!.maps} target="_blank" rel="noopener" className="btn btn-ghost">Abbotsford directions</a>
      </>
    ),
  },
  {
    key: "soft", img: P.chilliwack!.photo, alt: P.chilliwack!.alt, pos: "60% 50%", reveal: "beam", fx: "flicker",
    kicker: "Soft cloth · 7854 Vedder Rd, Chilliwack",
    title: ["Soft cloth.", "Deep clean."],
    body: "Gentle foam cloth lifts mud, road film and heavier dirt for a fuller, polished finish.",
    ctas: (
      <>
        <a href="#menu" className="btn btn-neon">Soft cloth prices</a>
        <a href={P.chilliwack!.maps} target="_blank" rel="noopener" className="btn btn-ghost">Chilliwack directions</a>
      </>
    ),
  },
  {
    key: "bundles", img: P["newton-surrey"]!.photo, alt: P["newton-surrey"]!.alt, pos: "50% 55%", reveal: "part", fx: "slide",
    kicker: "Bundle deals · in the Washworld app",
    title: ["Wash more.", "Pay less."],
    body: "Prepay four washes from $68 and catch members-only promotions in the Washworld app.",
    ctas: (
      <>
        <FakeLink href="/bundle-deals" className="btn btn-neon">See bundle deals</FakeLink>
        <a href={FACTS.appStore} target="_blank" rel="noopener" className="btn btn-ghost">Get the app</a>
      </>
    ),
  },
];

const ease = (t: number) => 1 - (1 - t) ** 3;
function runReveal(el: HTMLElement, kind: Reveal, done: () => void) {
  if (kind === "none") { el.style.clipPath = ""; done(); return; }
  const dur = 1050, start = performance.now(), W = el.clientWidth, H = el.clientHeight;
  const tick = (now: number) => {
    const t = ease(Math.min(1, (now - start) / dur));
    if (kind === "rollup") {
      // a roll-up bay door: slats lift from the floor, last slats lag behind
      const N = 8, d: string[] = [];
      for (let i = 0; i < N; i++) {
        const k = Math.max(0, Math.min(1, t * 1.5 - (N - 1 - i) * 0.06));
        const y0 = H - (i + 1) * (H / N), h = (H / N) * k + 0.5;
        d.push(`M0 ${y0 + H / N - h} H${W} V${y0 + H / N} H0 Z`);
      }
      el.style.clipPath = `path("${d.join(" ")}")`;
    } else if (kind === "beam") {
      // headlight beam: a cone opens from the left edge
      const a = t * 120, s = t * 140;
      el.style.clipPath = `polygon(0 ${50 - a}%, ${s}% ${50 - a * 1.6}%, ${s}% ${50 + a * 1.6}%, 0 ${50 + a}%)`;
    } else {
      const g = 50 - t * 50;
      el.style.clipPath = `polygon(0 0, ${50 - g}% 0, ${50 - g}% 100%, 0 100%, 0 0, 100% 0, 100% 100%, ${50 + g}% 100%, ${50 + g}% 0, 100% 0)`;
    }
    if (t < 1) requestAnimationFrame(tick); else { el.style.clipPath = ""; done(); }
  };
  requestAnimationFrame(tick);
}

const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function runText(root: HTMLElement, fx: Fx, wait = 0) {
  const lines = root.querySelectorAll<HTMLElement>("[data-line]");
  const rest = root.querySelectorAll<HTMLElement>("[data-in]");
  if (fx === "slide") lines.forEach((l, i) => l.animate([{ transform: "translateX(-104%)" }, { transform: "none" }], { duration: 850, delay: wait + 80 + i * 140, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }));
  else if (fx === "flicker") lines.forEach((l, i) => l.animate([{ opacity: 0 }, { opacity: 0.9, offset: 0.1 }, { opacity: 0.1, offset: 0.2 }, { opacity: 1, offset: 0.35 }, { opacity: 0.3, offset: 0.45 }, { opacity: 1 }], { duration: 900, delay: wait + i * 220, easing: "steps(1, end)", fill: "both" }));
  else lines.forEach((l, i) => {
    const full = l.dataset.text ?? "";
    const start = performance.now() + wait + i * 180;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 750));
      const fixed = Math.floor(p * full.length);
      l.textContent = full.split("").map((c, k) => (k < fixed || c === " " || c === "." ? c : FLAP[(Math.random() * FLAP.length) | 0])).join("");
      if (p < 1) requestAnimationFrame(step); else l.textContent = full;
    };
    requestAnimationFrame(step);
  });
  rest.forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: wait + 300 + i * 90, easing: "ease-out", fill: "both" }));
}

const fmt = (h: number) => {
  const H = Math.floor(h), M = Math.floor((h - H) * 60 / 5) * 5;
  return `${((H + 11) % 12) + 1}:${String(M).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
};

export function Hero() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const [hold, setHold] = useState(false);
  const [prog, setProg] = useState(0);
  const [hour, setHour] = useState(2);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const media = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const progRef = useRef(0);

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const go = useCallback((n: number) => {
    if (busy.current) return;
    const next = (n + SLIDES.length) % SLIDES.length;
    setCur((c) => { if (c === next) return c; setPrev(c); return next; });
  }, []);
  useEffect(() => {
    const el = refs.current[cur], m = media.current[cur];
    if (!el || reduce) { setPrev(null); return; }
    busy.current = true;
    const s = SLIDES[cur]!;
    if (m && prev !== null) runReveal(m, s.reveal, () => { busy.current = false; setPrev(null); });
    else { busy.current = false; setPrev(null); }
    const wait = prev === null && document.documentElement.classList.contains("ld") ? 2000 : 0;
    runText(el, s.fx, wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, reduce]);
  useEffect(() => {
    if (reduce) return;
    const D = cur === 0 ? 12000 : 7000;
    let last = performance.now(), raf = 0;
    progRef.current = 0;
    const tick = (now: number) => {
      const dt = now - last; last = now;
      if (!document.hidden && !hold) progRef.current = Math.min(1, progRef.current + dt / D);
      setProg(progRef.current);
      if (progRef.current >= 1) { go(cur + 1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur, reduce, hold, go]);

  return (
    <section className="relative bg-night" aria-roledescription="carousel" aria-label="Washworld highlights">
      <div className={`relative overflow-hidden ${HERO_H}`}>
        {SLIDES.map((s, i) => (
          <div key={s.key} ref={(el) => { refs.current[i] = el; }} className={`hs ${i === cur ? "on" : i === prev ? "out" : ""}`} aria-hidden={i !== cur} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${SLIDES.length}`}>
            <div ref={(el) => { media.current[i] = el; }} className="absolute inset-0 bg-night" onPointerEnter={() => i === 0 && setHold(true)} onPointerLeave={() => i === 0 && setHold(false)}>
              {i === 0 && (
                <>
                  <NightMap paused={i !== cur} onHour={setHour} className="absolute inset-0 h-full w-full" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(10,14,19,.95)_0%,rgba(10,14,19,.55)_38%,rgba(10,14,19,0)_62%)] lg:bg-[linear-gradient(20deg,rgba(10,14,19,.95)_0%,rgba(10,14,19,.6)_34%,rgba(10,14,19,0)_58%)]" />
                </>
              )}
              {s.img && (
                <>
                  <img src={s.img} alt={s.alt} className={`absolute inset-0 h-full w-full object-cover ${i === cur && !reduce ? "hs-push" : ""}`} style={{ objectPosition: s.pos }} draggable={false} />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,14,19,.97)_0%,rgba(10,14,19,.82)_45%,rgba(10,14,19,.35)_70%,rgba(10,14,19,.1)_100%)] md:bg-[linear-gradient(90deg,rgba(10,14,19,.92)_0%,rgba(10,14,19,.72)_42%,rgba(10,14,19,.08)_78%)]" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(10,14,19,.75),transparent)] max-md:hidden" />
                </>
              )}
            </div>
            <div className="hs-text wrap pointer-events-none relative flex h-full items-end pb-[96px] md:pb-[104px]">
              <div className="pointer-events-auto max-w-[680px]">
                <p data-in className="kicker text-glow/90"><span className="lamp" />{s.kicker}</p>
                {(() => { const T = i === 0 ? "h1" : "h2"; return (
                  <T className="hero-title mt-3 text-glow">
                    {s.title.map((t, k) => (
                      <span key={k} className="block overflow-hidden"><span data-line data-text={t} className="inline-block">{t}</span></span>
                    ))}
                  </T>
                ); })()}
                <p data-in className="mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-glow/90 md:text-[18px] max-md:line-clamp-3 [@media(max-height:760px)]:line-clamp-2">{s.body}</p>
                <div data-in className="hero-ctas mt-6 flex flex-wrap gap-3">{s.ctas}</div>
              </div>
            </div>
          </div>
        ))}

        {/* clock readout for the map slide */}
        <div className={`pointer-events-none absolute right-3 top-3 z-10 text-right transition-opacity duration-500 md:right-8 md:top-7 ${cur === 0 ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          <p className="clock tnum font-display text-[40px] font-extrabold leading-none text-glow md:text-[76px]">{fmt(hour)}</p>
          <p className="mt-2 flex items-center justify-end gap-1.5 text-[14px] font-semibold text-glow">
            {PLACES.map((p) => <span key={p.slug} className="lamp !h-2 !w-2" />)}
            <span className="ml-1">5 of 5 open</span>
          </p>
          <p className="mt-1 text-[14px] text-dim max-md:hidden">Move across the map to change the time</p>
        </div>

        {/* C: counter + arrows */}
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-end justify-end md:bottom-7">
          <div className="pointer-events-auto flex items-center gap-2">
            <p className="tnum mr-2 font-display text-[22px] font-extrabold text-glow"><span className="text-neon">0{cur + 1}</span> / 0{SLIDES.length}</p>
            <span className="relative hidden h-[2px] w-24 bg-glow/25 sm:block"><span className="absolute inset-y-0 left-0 bg-neon" style={{ width: `${(reduce ? 1 : prog) * 100}%` }} /></span>
            <button onClick={() => go(cur - 1)} className="grid h-11 w-11 place-items-center border-2 border-glow/40 text-glow hover:border-glow" aria-label="Previous slide">←</button>
            <button onClick={() => go(cur + 1)} className="grid h-11 w-11 place-items-center border-2 border-glow/40 text-glow hover:border-glow" aria-label="Next slide">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
