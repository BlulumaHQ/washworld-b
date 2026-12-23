import { DISC, DROP, LOGO_BLUE, LOGO_VIEWBOX, MARK_VIEWBOX, RING, WASH, WORLD } from "@/lib/logo-paths";

/** The client's logo (traced 1:1). On the night header: white letters, the disc stays logo blue. Switches on like a neon tube. */
export function Logo({ light = true, animate = true, className = "" }: { light?: boolean; animate?: boolean; className?: string }) {
  const wash = light ? "#FFFFFF" : LOGO_BLUE;
  const world = light ? "#E9EEF3" : "#11161C";
  return (
    <svg viewBox={LOGO_VIEWBOX} className={`logo block h-auto overflow-visible ${animate ? "lg-in" : ""} ${className}`} role="img" aria-label="Washworld">
      <g className="lgb" style={{ ["--d" as string]: "0s" }}>
        <path d={DISC} fill={LOGO_BLUE} />
        <path d={RING} fill="#fff" fillRule="evenodd" />
      </g>
      <path d={DROP} fill="#fff" fillRule="evenodd" className="lgb" style={{ ["--d" as string]: ".25s" }} />
      {[...WASH, ...WORLD].map((d, i) => (
        <path key={i} d={d} fill={i < 4 ? wash : world} fillRule="evenodd" className="lgb lgb-l" style={{ ["--d" as string]: `${0.35 + ((i * 3) % 9) * 0.06}s` }} />
      ))}
    </svg>
  );
}

export function Mark({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} style={style} aria-hidden="true">
      <path d={DISC} fill={LOGO_BLUE} />
      <path d={RING} fill="#fff" fillRule="evenodd" />
      <path d={DROP} fill="#fff" fillRule="evenodd" />
    </svg>
  );
}

export function Drop({ color = "currentColor", className = "", style }: { color?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="47 38 66 101" className={className} style={style} aria-hidden="true">
      <path d={DROP} fill={color} fillRule="evenodd" />
    </svg>
  );
}
