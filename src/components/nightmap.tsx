import { useEffect, useRef } from "react";
import { PLACES } from "@/lib/facts";
import { DISC, DROP, LOGO_BLUE } from "@/lib/logo-paths";

/**
 * "Open all night": the Lower Mainland and Fraser Valley at night, river and Highway 1, with the
 * five Washworld marks along the way. The cursor is the clock: moving left → right scrubs the day
 * from midnight to midnight; the sky and land change, traffic thins and swells, and every pin
 * stays OPEN. Click flashes the five pins. Left alone (or on phones) the clock runs by itself.
 * Reduced motion: a still map at 2 AM.
 */
type Pt = [number, number];
const RIVER: Pt[] = [[-20, 246], [120, 238], [260, 200], [380, 188], [470, 214], [560, 248], [650, 262], [760, 236], [860, 214], [1020, 198]];
const HWY1: Pt[] = [[-20, 300], [120, 296], [250, 300], [360, 278], [520, 322], [690, 332], [850, 302], [1020, 286]];
const LOUGHEED: Pt[] = [[250, 196], [340, 150], [440, 124], [600, 138], [700, 160]];

function lerpC(a: number[], b: number[], t: number) { return a.map((v, i) => Math.round(v + (b[i]! - v) * t)); }
const rgb = (c: number[], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
// sky colours by hour: midnight, dawn, noon, dusk
function sky(h: number) {
  const N = [7, 11, 18], D = [62, 52, 70], M = [38, 66, 94], K = [70, 44, 52];
  if (h < 5) return N; if (h < 7) return lerpC(N, D, (h - 5) / 2); if (h < 10) return lerpC(D, M, (h - 7) / 3);
  if (h < 16) return M; if (h < 19) return lerpC(M, K, (h - 16) / 3); if (h < 21) return lerpC(K, N, (h - 19) / 2); return N;
}
const dark = (h: number) => (h < 6 || h > 20 ? 1 : h < 8 ? 1 - (h - 6) / 2 : h > 18 ? (h - 18) / 2 : 0);

export function NightMap({ onHour, paused = false, className = "" }: { onHour?: (h: number) => void; paused?: boolean; className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const cb = useRef(onHour);
  cb.current = onHour;

  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const disc = new Path2D(DISC), drop = new Path2D(DROP);
    let W = 0, H = 0, dpr = 1, raf = 0, hour = 2, target = 2, lastMove = -1e9, flash = 0, lastEmit = 0;
    let rx = 0, ry = 0, rw = 1, rh = 1, mobile = false;
    // cars travel along Hwy 1: t in 0..1, dir ±1
    const cars = Array.from({ length: 46 }, (_, i) => ({ t: (i * 0.137) % 1, dir: i % 2 ? 1 : -1, v: 0.00025 + ((i * 7) % 5) * 0.00006 }));
    const stars = Array.from({ length: 120 }, (_, i) => [((i * 97) % 1000) / 1000, ((i * 53) % 330) / 1000, ((i * 31) % 10) / 10] as const);

    const P = (p: Pt): Pt => [rx + (p[0] / 1000) * rw, ry + (p[1] / 400) * rh];
    function along(path: Pt[], t: number): Pt {
      const n = path.length - 1, f = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(f), k = f - i;
      const a = path[i]!, b = path[i + 1]!;
      return P([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
    function line(path: Pt[]) {
      ctx.beginPath();
      path.forEach((p, i) => {
        const [x, y] = P(p);
        if (i === 0) ctx.moveTo(x, y);
        else { const [px, py] = P(path[i - 1]!); ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); }
      });
      const [lx, ly] = P(path[path.length - 1]!); ctx.lineTo(lx, ly);
    }

    function resize() {
      const r = c.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      mobile = W < 768;
      if (mobile) { rx = W * 0.03; rw = W * 0.8; ry = H * 0.14; rh = H * 0.26; }
      else { rx = Math.max(W * 0.42, Math.max(0, (W - 1360) / 2) + 684); rw = W * 0.95 - rx; ry = H * 0.16; rh = H * 0.6; }
      draw(performance.now());
    }

    function draw(now: number) {
      const d = dark(hour), s = sky(hour);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(s)); g.addColorStop(1, rgb(lerpC(s, [4, 6, 10], 0.7)));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // stars at night
      if (d > 0.05) for (const [sx, sy, tw] of stars) {
        ctx.fillStyle = `rgba(233,238,243,${d * (0.25 + 0.35 * Math.abs(Math.sin(now / 900 + tw * 9)))})`;
        ctx.fillRect(sx * W, sy * H, 1.4, 1.4);
      }
      // land grid (survey lines)
      ctx.strokeStyle = `rgba(167,179,191,${0.05 + 0.04 * (1 - d)})`; ctx.lineWidth = 1;
      for (let x = rx; x < rx + rw; x += rw / 14) { ctx.beginPath(); ctx.moveTo(x, ry - rh * 0.1); ctx.lineTo(x, ry + rh * 1.1); ctx.stroke(); }
      // river
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      line(RIVER); ctx.strokeStyle = rgb(lerpC([24, 48, 72], [64, 110, 150], 1 - d)); ctx.lineWidth = Math.max(8, rh * 0.06); ctx.stroke();
      line(RIVER); ctx.strokeStyle = `rgba(169,210,240,${0.18 + 0.12 * Math.sin(now / 700)})`; ctx.lineWidth = 1.5; ctx.setLineDash([2, 14]); ctx.lineDashOffset = -now / 60; ctx.stroke(); ctx.setLineDash([]);
      // roads
      line(LOUGHEED); ctx.strokeStyle = "rgba(167,179,191,.28)"; ctx.lineWidth = 2; ctx.stroke();
      line(HWY1); ctx.strokeStyle = "rgba(167,179,191,.45)"; ctx.lineWidth = Math.max(3, rh * 0.018); ctx.stroke();
      line(HWY1); ctx.strokeStyle = "rgba(10,14,19,.6)"; ctx.lineWidth = 1; ctx.setLineDash([6, 10]); ctx.stroke(); ctx.setLineDash([]);
      // traffic: busier by day and at rush hours, headlights glow at night
      const busy = 0.35 + 0.65 * Math.max(Math.exp(-((hour - 8) ** 2) / 3), Math.exp(-((hour - 17) ** 2) / 4), 0.45 * (1 - d));
      const n = Math.round(cars.length * busy);
      for (let i = 0; i < n; i++) {
        const car = cars[i]!;
        const [x, y] = along(HWY1, car.t);
        const off = car.dir * 3;
        if (car.dir > 0) {
          if (d > 0.2) { const rg = ctx.createRadialGradient(x + 6, y + off, 0, x + 6, y + off, 14); rg.addColorStop(0, `rgba(255,240,200,${0.35 * d})`); rg.addColorStop(1, "rgba(255,240,200,0)"); ctx.fillStyle = rg; ctx.fillRect(x - 8, y + off - 14, 28, 28); }
          ctx.fillStyle = "#FFF6DE";
        } else ctx.fillStyle = "#FF5A3C";
        ctx.beginPath(); ctx.arc(x, y + off, 1.8, 0, 7); ctx.fill();
      }
      // pins: the client's mark, always open
      const ms = mobile ? 20 : Math.max(24, Math.min(40, rw * 0.05));
      ctx.font = `600 ${mobile ? 11 : 13}px "Albert Sans Variable", sans-serif`;
      ctx.textBaseline = "middle";
      PLACES.forEach((pl, i) => {
        const [x, y] = P(pl.map);
        const pulse = (now / 1600 + i * 0.2) % 1;
        ctx.strokeStyle = `rgba(44,127,193,${(1 - pulse) * 0.7})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, ms * 0.55 + pulse * ms * 0.9, 0, 7); ctx.stroke();
        if (flash > 0) { ctx.fillStyle = `rgba(255,90,60,${flash * 0.35})`; ctx.beginPath(); ctx.arc(x, y, ms * 1.4, 0, 7); ctx.fill(); }
        ctx.save(); ctx.translate(x - ms / 2, y - ms / 2); ctx.scale(ms / 153, ms / 153); ctx.translate(-3, -8);
        ctx.fillStyle = LOGO_BLUE; ctx.fill(disc); ctx.fillStyle = "#fff"; ctx.fill(drop, "evenodd"); ctx.restore();
        const label = pl.area.toUpperCase();
        const tw = ctx.measureText(label).width;
        const tag = mobile ? 0 : ctx.measureText("OPEN").width + 10;
        const boxW = tw + tag + 12;
        const right = x + ms * 0.7 + boxW < W - 6;
        const lx = right ? x + ms * 0.7 : x - ms * 0.7 - boxW + 8, ly = y - ms * 0.15 + (mobile ? (i % 2 ? ms * 0.95 : -ms * 0.75) : 0);
        ctx.fillStyle = "rgba(10,14,19,.78)"; ctx.fillRect(lx - 4, ly - 10, boxW, 20);
        ctx.fillStyle = "#E9EEF3"; ctx.fillText(label, lx + 2, ly);
        if (!mobile) { ctx.fillStyle = "#FF5A3C"; ctx.fillText("OPEN", lx + tw + 10, ly); }
      });
      ctx.font = `italic 500 ${mobile ? 11 : 13}px "Albert Sans Variable", sans-serif`;
      ctx.fillStyle = "rgba(167,179,191,.75)";
      if (!mobile) { const [fx, fy] = P([590, 262]); ctx.fillText("Fraser River", fx, fy + 18); }
      if (!mobile) { const [hx, hy] = P([600, 330]); ctx.fillText("Hwy 1", hx, hy + 18); }
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (pausedRef.current) return;
      if (!fine || now - lastMove > 4000) target = (target + 0.012) % 24; // the clock runs by itself
      let dh = target - hour; if (dh > 12) dh -= 24; if (dh < -12) dh += 24;
      hour = (hour + dh * 0.12 + 24) % 24;
      for (const car of cars) car.t = (car.t + car.v * car.dir + 1) % 1;
      flash = Math.max(0, flash - 0.02);
      draw(now);
      if (now - lastEmit > 120) { lastEmit = now; cb.current?.(hour); }
    }
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      if (e.pointerType !== "mouse" && e.buttons === 0) return;
      target = Math.max(0, Math.min(23.99, ((e.clientX - r.left) / r.width) * 24)); lastMove = performance.now();
    };
    const click = () => { flash = 1; };
    resize();
    cb.current?.(hour);
    const ro = new ResizeObserver(resize); ro.observe(c);
    if (!reduce) {
      const host = c.parentElement!;
      host.addEventListener("pointermove", move); host.addEventListener("pointerdown", click);
      raf = requestAnimationFrame(frame);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", click); };
    }
    return () => ro.disconnect();
  }, []);

  return <canvas ref={cv} className={className} aria-hidden="true" />;
}
