import { useEffect, useRef, useState, type ReactNode } from "react";
import { BACKGROUNDS, CONTROLS, FONTS, LAYOUTS, PALETTES, REVEALS, TEXTFX, byId, encode, fontHref, type Combo } from "./registry";

export function useAllFonts() {
  useEffect(() => {
    const id = "hf-fonts";
    if (document.getElementById(id)) return;
    const ids = FONTS.map((f) => f.id);
    // split into 3 requests to keep URLs short
    [0, 1, 2].forEach((k) => {
      const l = document.createElement("link");
      l.id = k === 0 ? id : `${id}-${k}`;
      l.rel = "stylesheet";
      l.href = fontHref(ids.filter((_, i) => i % 3 === k));
      document.head.appendChild(l);
    });
  }, []);
}

/** Mounts children only while near the viewport, so 50 live heroes don't all animate at once. */
export function Lazy({ children, height }: { children: ReactNode; height: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={height} style={{ background: "#1a1a1a" }}>{on ? children : null}</div>;
}

export function ComboLabel({ c }: { c: Combo }) {
  const f = byId(FONTS, c.F);
  const rows: [string, string][] = [
    ["版面", byId(LAYOUTS, c.L).zh],
    ["背景", byId(BACKGROUNDS, c.B).zh],
    ["轉場", c.R.map((r) => byId(REVEALS, r).zh).join("、")],
    ["文字", c.T.map((t) => byId(TEXTFX, t).zh).join("、")],
    ["字體", `${f.display} + ${f.body}`],
    ["控制", byId(CONTROLS, c.C).zh],
    ["配色", byId(PALETTES, c.P).name],
  ];
  return (
    <div className="grid grid-cols-[44px_1fr] gap-x-3 gap-y-1 text-[13px] leading-snug text-[#cfcfcf]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents"><span className="text-[#8a8a8a]">{k}</span><span>{v}</span></div>
      ))}
    </div>
  );
}

export const codeOf = encode;
