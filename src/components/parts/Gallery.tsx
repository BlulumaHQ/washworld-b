import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { FONTS, PALETTES, byId } from "@/components/hero-factory/registry";
import { DEFAULT_THEME, PartsTheme, ScrollRoot, type Theme } from "./kit";
import { findStyle, styleTheme, useStyleFonts } from "@/components/styles";
import { GROUPS } from "./index";
import { codeOf, type Part } from "./types";

export function themeFrom(p: number, f: number): Theme {
  const pal = byId(PALETTES, p); const font = byId(FONTS, f);
  return { ...DEFAULT_THEME, bg: pal.bg, ink: pal.ink, accent: pal.accent, light: pal.light, display: `'${font.display}'`, body: `'${font.body}'` };
}

function Lazy({ children, h }: { children: ReactNode; h: number }) {
  const ref = useRef<HTMLDivElement>(null); const [on, setOn] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { rootMargin: "400px 0px" }); io.observe(ref.current!); return () => io.disconnect(); }, []);
  return <div ref={ref} style={{ minHeight: on ? undefined : h }}>{on ? children : null}</div>;
}

function Frame({ part }: { part: Part }) {
  const [replay, setReplay] = useState(0);
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const C = part.C;
  const f = part.frame ?? "static";
  if (f === "scroll")
    return (
      <div className="relative">
        <div className="h-[520px] overflow-hidden" style={{ transform: "translateZ(0)" }}>
          <div ref={setEl} className="h-full overflow-y-auto overflow-x-hidden">
            {el && <ScrollRoot el={el}><C /></ScrollRoot>}
          </div>
        </div>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">在框裡往下捲 ↓</span>
      </div>
    );
  return (
    <div className="relative overflow-hidden" style={{ transform: "translateZ(0)" }}>
      <C key={replay} replay={replay} />
      {f === "replay" && <button type="button" onClick={() => setReplay((r) => r + 1)} className="absolute right-3 top-3 z-[200] rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black shadow">Replay</button>}
    </div>
  );
}

/** st = Style 圖層 number: shows every part in that style's colours and fonts (/parts?g=all&st=4). */
export function PartsGallery({ group, p, f, st, onTheme }: { group: string; p: number; f: number; st?: number | undefined; onTheme: (p: number, f: number) => void }) {
  const style = st ? findStyle(st) : undefined;
  useStyleFonts(style ? [style] : []);
  const theme = style ? { ...themeFrom(p, f), ...styleTheme(style) } : themeFrom(p, f);
  const shown = group === "all" ? GROUPS : GROUPS.filter((g) => g.code === group);
  const total = GROUPS.reduce((n, g) => n + g.parts.length, 0);
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <header className="sticky top-0 z-[300] border-b border-white/10 bg-[#0f0f0f]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-4 py-3">
          <h1 className="m-0 mr-auto text-lg font-bold">網站零件工廠 · {total} 個零件</h1>
          <Link to="/styles" className="text-sm text-white/70 no-underline">Style 圖層 →</Link>
          <Link to="/" className="text-sm text-white/70 no-underline">Hero 工廠 →</Link>
          <Link to="/build" className="rounded-full bg-[#D7F25C] px-4 py-2 text-sm font-bold text-black no-underline">自己組一個網站</Link>
          <select aria-label="配色" value={p} onChange={(e) => onTheme(Number(e.target.value), f)} className="rounded-full border border-white/20 bg-black px-3 py-2 text-sm">{PALETTES.map((x) => <option key={x.id} value={x.id}>配色：{x.name}</option>)}</select>
          <select aria-label="字體" value={f} onChange={(e) => onTheme(p, Number(e.target.value))} className="max-w-[230px] rounded-full border border-white/20 bg-black px-3 py-2 text-sm">{FONTS.map((x) => <option key={x.id} value={x.id}>字體：{x.display} + {x.body}</option>)}</select>
        </div>
        <nav className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4 pb-3 text-sm">
          <Link to="/parts" search={{ g: "all", p, f }} className={`shrink-0 rounded-full px-3 py-1.5 no-underline ${group === "all" ? "bg-white text-black" : "text-white/80"}`}>全部</Link>
          {GROUPS.map((g) => <Link key={g.code} to="/parts" search={{ g: g.code, p, f }} className={`shrink-0 rounded-full px-3 py-1.5 no-underline ${group === g.code ? "bg-white text-black" : "text-white/80"}`}>{g.code} {g.zh}</Link>)}
        </nav>
      </header>
      <PartsTheme value={theme}>
        <main className="mx-auto max-w-[1400px] space-y-16 px-4 py-8">
          {shown.map((g) => (
            <section key={g.code}>
              <div className="mb-5 flex flex-wrap items-baseline gap-3"><h2 className="m-0 text-2xl font-black text-[#D7F25C]">{g.code}</h2><h3 className="m-0 text-xl font-bold">{g.zh} <span className="text-white/50">{g.en}</span></h3><p className="m-0 w-full text-sm text-white/60">{g.note}</p></div>
              <div className="space-y-8">
                {g.parts.map((part) => (
                  <article key={part.id} className="overflow-hidden rounded-xl border border-white/10 bg-[#161616]">
                    <Lazy h={part.h ?? 420}><Frame part={part} /></Lazy>
                    <div className="flex flex-wrap items-center gap-4 p-4">
                      <code className="rounded bg-black px-2 py-1 text-sm font-bold text-[#D7F25C]">{codeOf(g.code, part.id)}</code>
                      <span className="font-bold">{part.zh}</span><span className="text-white/50">{part.en}</span>
                      <span className="ml-auto text-sm text-white/60">適合：{part.fits}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>
      </PartsTheme>
    </div>
  );
}
