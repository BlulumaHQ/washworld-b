import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, NAV, PLACES } from "@/lib/facts";
import { DISC, DROP, LOGO_BLUE, RING } from "@/lib/logo-paths";
import { FakeLink } from "@/components/fake-link";
import { Logo, Mark } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";

// Header logo (very wide wordmark, 品味總管 §1): desktop width 260px, phone 164px; shrink-0.
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-night/94 text-glow backdrop-blur">
      <div className="wrap flex h-[70px] items-center justify-between gap-4 md:h-[86px]">
        <Link to="/" className="shrink-0 no-underline" aria-label="Washworld home">
          <Logo className="w-[164px] md:w-[260px]" />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="font-display text-[20px] font-extrabold uppercase tracking-[0.04em] no-underline transition-colors hover:text-neon">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <span className="hidden items-center gap-2 text-[15px] font-semibold xl:flex"><span className="lamp" />All 5 open now</span>
          <a href={FACTS.phoneHref} className="btn btn-neon !min-h-[46px] !px-5 !text-[18px] max-md:hidden">{FACTS.phone}</a>
          <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-glow transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-4 bg-neon transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-glow transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-rule py-3 font-display text-[36px] font-extrabold uppercase leading-tight no-underline">{m.label}</FakeLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#stops" onClick={() => setOpen(false)} className="btn btn-neon">Find a wash</a>
            <a href={FACTS.phoneHref} className="btn btn-ghost">{FACTS.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * Footer moment: a neon "OPEN 24 HRS" sign. Each letter is its own tube; it buzzes now and then,
 * and the letters nearest the cursor burn brighter. The client's mark is lit beside it.
 */
const SIGN = ["O", "P", "E", "N", " ", "2", "4", " ", "H", "R", "S"];
function NeonSign() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ls = [...el.querySelectorAll<HTMLElement>(".nl")];
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const host = el.closest("footer")!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ls.forEach((l) => {
        const b = l.getBoundingClientRect(); const d = Math.hypot(e.clientX - (b.left + b.width / 2), (e.clientY - (b.top + b.height / 2)) * 0.6);
        const k = Math.max(0, 1 - d / (r.width * 0.22));
        l.style.filter = `drop-shadow(0 0 ${6 + k * 22}px rgba(255,90,60,${0.55 + k * 0.45})) brightness(${1 + k * 0.35})`;
      });
    };
    const leave = () => ls.forEach((l) => { l.style.filter = ""; });
    const buzz = setInterval(() => {
      const l = ls[(Math.random() * ls.length) | 0]; if (!l) return;
      l.animate([{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], { duration: 420, easing: "steps(1, end)" });
    }, fine ? 2600 : 1600);
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave);
    return () => { clearInterval(buzz); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div ref={box} className="flex select-none items-center gap-[3vw] rounded-[10px] border-2 border-rule bg-[#07090C] px-[3vw] py-[2.4vw] md:gap-8 md:px-10 md:py-8" aria-label="Open 24 hours" role="img">
      <Mark className="h-[11vw] w-auto shrink-0 drop-shadow-[0_0_18px_rgba(44,127,193,.75)] md:h-[120px]" />
      <div className="flex flex-1 items-center justify-between font-display font-extrabold uppercase leading-none text-[13vw] md:text-[150px]" aria-hidden="true">
        {SIGN.map((c, i) => c === " "
          ? <span key={i} className="w-[2vw] md:w-6" />
          : <span key={i} className="nl inline-block text-transparent [-webkit-text-stroke:2px_#FF7A5F] [filter:drop-shadow(0_0_6px_rgba(255,90,60,.6))] md:[-webkit-text-stroke:3px_#FF7A5F]">{c}</span>)}
      </div>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="lane kerb-top relative overflow-hidden bg-night text-glow">
      <div className="wrap relative pt-20 md:pt-24">
        <div className="pl-5 md:pl-8"><NeonSign /></div>
        <div className="mt-14 grid gap-12 pl-5 md:mt-20 md:pl-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-[52px] font-extrabold uppercase leading-[0.92] md:text-[72px]">Pull in <span className="text-neon">any time.</span></p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic><a href="#stops" className="btn btn-neon">Find a wash</a></Magnetic>
              <Magnetic><a href={`mailto:${FACTS.email}`} className="btn btn-ghost">Email us</a></Magnetic>
            </div>
          </div>
          <div className="text-[16px] leading-[1.7]">
            <p className="kicker mb-3 text-dim">Locations · open 24/7</p>
            {PLACES.map((l) => <a key={l.slug} href={l.maps} target="_blank" rel="noopener" className="flex items-center gap-2 py-1 no-underline hover:text-neon"><span className="lamp !h-1.5 !w-1.5" />{l.name}</a>)}
          </div>
          <div className="text-[16px] leading-[1.7]">
            <p className="kicker mb-3 text-dim">Reach us</p>
            <a href={FACTS.phoneHref} className="block py-1 font-display text-[30px] font-extrabold no-underline hover:text-neon">{FACTS.phone}</a>
            <a href={`mailto:${FACTS.email}`} className="block py-1 no-underline hover:text-neon">{FACTS.email}</a>
            <p className="py-1 text-dim">Office: {FACTS.office}</p>
            <div className="mt-2 flex flex-wrap gap-x-4">
              <a href={FACTS.facebook} target="_blank" rel="noopener" className="py-1 no-underline hover:text-neon">Facebook</a>
              <a href={FACTS.instagram} target="_blank" rel="noopener" className="py-1 no-underline hover:text-neon">Instagram</a>
              <a href={FACTS.linkedin} target="_blank" rel="noopener" className="py-1 no-underline hover:text-neon">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-16 border-t border-rule">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-dim md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. Serving BC drivers since {FACTS.since}.</span>
          <span>Design concept for portfolio purposes only. Not the official website of Washworld Car Wash.</span>
          <span>Concept design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-neon">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: a 24-hour dial sweeps once, the mark switches on in the middle, then the night rolls up like a bay door. */
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <svg viewBox="0 0 150 150" className="ld-dial">
        <circle cx="75" cy="75" r="70" fill="none" stroke="#2A3A4C" strokeWidth="4" />
        <circle cx="75" cy="75" r="70" fill="none" stroke="#FF5A3C" strokeWidth="4" className="ld-sweep" transform="rotate(-90 75 75)" />
        {Array.from({ length: 24 }, (_, h) => <line key={h} x1="75" y1="9" x2="75" y2={h % 6 ? 14 : 18} stroke="#A7B3BF" strokeWidth="1.5" transform={`rotate(${h * 15} 75 75)`} />)}
        <g className="ld-hand"><line x1="75" y1="75" x2="75" y2="16" stroke="#E9EEF3" strokeWidth="2.5" strokeLinecap="round" /></g>
        <g className="ld-mark" transform="translate(45 45) scale(.392) translate(-3 -8)">
          <path d={DISC} fill={LOGO_BLUE} />
          <path d={RING} fill="#fff" fillRule="evenodd" />
          <path d={DROP} fill="#fff" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
