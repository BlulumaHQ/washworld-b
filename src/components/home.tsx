import { useEffect, useRef, useState, type FormEvent, type PointerEvent as RPE } from "react";
import { Hero } from "@/components/hero";
import { Mark, Drop } from "@/components/logo";
import { FakeLink } from "@/components/fake-link";
import { Magnetic, Tilt } from "@/components/parts/motion";
import { BUNDLES, BUNDLE_NOTE, EXTRAS, FACTS, FAQS, PACKAGES, PLACES } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rv")];
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

const P = Object.fromEntries(PLACES.map((p) => [p.slug, p]));
const light = { ["--lane-c" as string]: "rgba(17,22,28,.28)" };

export function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <Stops />
      <MenuBoard />
      <Compare />
      <Bundles />
      <AppAndExtras />
      <Questions />
    </>
  );
}

/* ── Five stops: tall cards that tilt toward the cursor ── */
function Stops() {
  return (
    <section id="stops" className="lane kerb-top relative scroll-mt-24 bg-paper py-24 text-ink md:py-32" style={light}>
      <div className="wrap">
        <div className="rv flex flex-wrap items-end justify-between gap-6 pl-5 md:pl-8">
          <h2 className="h2 max-w-[9ch]">Five stops on the way home.</h2>
          <p className="max-w-[40ch] text-[18px] text-grey">Richmond to Chilliwack, the Lower Mainland and the Fraser Valley. Pull in at any hour: every location is open 24/7.</p>
        </div>
        <div className="-mx-5 mt-14 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 md:pb-0">
          {PLACES.map((l, i) => (
            <div key={l.slug} className="rv w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto" style={{ transitionDelay: `${i * 70}ms` }}>
              <Tilt max={7}>
                <a href={l.maps} target="_blank" rel="noopener" className="group relative block aspect-[3/4.4] overflow-hidden rounded-[6px] bg-night text-glow no-underline">
                  <img src={l.photo} alt={l.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" draggable={false} style={{ objectPosition: "50% 50%" }} />
                  <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,14,19,.95)_0%,rgba(10,14,19,.5)_45%,rgba(10,14,19,0)_70%)]" />
                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-[3px] bg-night/85 px-2.5 py-1 text-[13px] font-bold uppercase tracking-[.12em]"><span className="lamp flick !h-2 !w-2" style={{ animationDelay: `${i * 1.3}s` }} />Open 24/7</span>
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="block font-display text-[34px] font-extrabold uppercase leading-[0.95]">{l.name}</span>
                    <span className="mt-2 block text-[15px] text-glow/85">{l.services.join(" · ")}</span>
                    <span className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-neon2">Directions <span aria-hidden="true">→</span></span>
                  </span>
                </a>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── The menu board: like the board at the pay station, LED dots for what each package runs ── */
function MenuBoard() {
  const [type, setType] = useState<"soft" | "touch">("soft");
  const T = PACKAGES[type];
  return (
    <section id="menu" className="lane kerb-top relative scroll-mt-24 bg-night py-24 md:py-32">
      <div className="mark-tile absolute inset-0 opacity-60" />
      <div className="wrap relative">
        <div className="rv grid gap-6 pl-5 md:pl-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="kicker text-dim"><span className="lamp" />Wash packages</p>
            <h2 className="h2 mt-4 max-w-[10ch]">Read the board. Pick a lane.</h2>
          </div>
          <div className="flex gap-2" role="tablist" aria-label="Wash type">
            {(["soft", "touch"] as const).map((k) => (
              <button key={k} role="tab" aria-selected={type === k} onClick={() => setType(k)} className={`btn !min-h-[48px] ${type === k ? "btn-neon" : "btn-ghost"}`}>{PACKAGES[k].label}</button>
            ))}
          </div>
        </div>
        <div className="rv mt-12 overflow-hidden rounded-[8px] border-2 border-rule bg-night2 shadow-[0_0_0_6px_#0A0E13,0_0_0_8px_#2A3A4C]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-rule px-5 py-4 md:px-8">
            <p className="font-display text-[26px] font-extrabold uppercase md:text-[32px]">{T.label} <span className="text-dim">· per wash</span></p>
            <p className="text-[16px] text-dim">{T.best}</p>
          </div>
          <p className="px-5 pt-3 text-[14px] font-semibold text-neon2 md:hidden">Swipe the board for all {T.packs.length} prices →</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="sticky left-0 z-[1] w-[38%] max-md:w-[150px] bg-night2 px-5 py-5 text-[14px] font-bold uppercase tracking-[.14em] text-dim md:px-8" scope="col">Station</th>
                  {T.packs.map((p) => (
                    <th key={p.name} scope="col" className={`px-3 py-5 text-center align-bottom ${p.popular ? "bg-neon/10" : ""}`}>
                      {p.popular && <span className="mb-2 inline-block rounded-[3px] bg-neon px-2 py-0.5 text-[12px] font-bold uppercase tracking-[.1em] text-night">Most popular</span>}
                      <span className="block font-display text-[22px] font-extrabold uppercase leading-tight">{p.name}</span>
                      <span className="tnum clock block font-display text-[46px] font-extrabold leading-none text-neon md:text-[56px]">${p.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {T.steps.map((s, i) => (
                  <tr key={s} className="border-t border-rule/70">
                    <th scope="row" className="sticky left-0 z-[1] bg-night2 px-4 py-3 text-[15px] font-medium max-md:max-w-[150px] md:px-8 md:text-[16px]">{s}</th>
                    {T.packs.map((p) => (
                      <td key={p.name} className={`px-3 py-3 text-center ${p.popular ? "bg-neon/10" : ""}`}>
                        {i < p.steps
                          ? <span className="inline-block h-3.5 w-3.5 rounded-full bg-logo shadow-[0_0_10px_rgba(44,127,193,.9)]" aria-label="Included" role="img" />
                          : <span className="inline-block h-3.5 w-3.5 rounded-full border border-rule" aria-label="Not included" role="img" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-rule px-5 py-5 md:px-8">
            <p className="text-[16px] text-dim">Services vary by location. Four-wash bundles start at $68.</p>
            <Magnetic><a href="#stops" className="btn btn-neon">Find a {T.label.toLowerCase()} wash</a></Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Soft cloth or touchless: drag the divider between the two bays ── */
function Compare() {
  const [x, setX] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const set = (e: RPE) => { const r = box.current!.getBoundingClientRect(); setX(Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100))); };
  return (
    <section className="lane kerb-top relative bg-concrete py-24 text-ink md:py-32" style={light}>
      <div className="wrap">
        <div className="rv grid gap-6 pl-5 md:pl-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="h2 max-w-[10ch]">Soft cloth or touchless?</h2>
          <p className="max-w-[46ch] text-[18px] text-grey">Heavy grime calls for soft cloth. A quick refresh between details is what touchless does best. Drag the line to compare the two bays.</p>
        </div>
        <div
          ref={box}
          className="rv relative mt-12 aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[6px] sm:aspect-[16/9]"
          onPointerDown={(e) => { drag.current = true; set(e); }}
          onPointerMove={(e) => { if (drag.current || e.pointerType === "mouse") set(e); }}
          onPointerUp={() => { drag.current = false; }}
          onPointerLeave={() => { drag.current = false; }}
        >
          <img src={P.chilliwack!.photo} alt={P.chilliwack!.alt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
            <img src={P["maple-ridge"]!.photo} alt={P["maple-ridge"]!.alt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-neon shadow-[0_0_18px_rgba(255,90,60,.9)]" style={{ left: `${x}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neon font-display text-[20px] font-extrabold text-night">⟷</span>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-4 max-w-[44%] rounded-[4px] bg-night/88 p-4 text-glow md:bottom-6 md:left-6 md:p-5">
            <p className="font-display text-[26px] font-extrabold uppercase leading-none md:text-[32px]">Soft cloth</p>
            <p className="mt-2 text-[15px] text-glow/85 max-sm:hidden">{PACKAGES.soft.best}. 4 packages, $16–$26.</p>
            <p className="mt-1 text-[14px] text-dim">Chilliwack</p>
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 max-w-[44%] rounded-[4px] bg-night/88 p-4 text-right text-glow md:bottom-6 md:right-6 md:p-5">
            <p className="font-display text-[26px] font-extrabold uppercase leading-none md:text-[32px]">Touchless</p>
            <p className="mt-2 text-[15px] text-glow/85 max-sm:hidden">{PACKAGES.touch.best}. 3 packages, $16–$23.</p>
            <p className="mt-1 text-[14px] text-dim">Maple Ridge</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Bundles: wash tickets with a perforated stub ── */
function Bundles() {
  return (
    <section className="lane kerb-top relative overflow-hidden bg-night2 py-24 md:py-32">
      <Mark className="pointer-events-none absolute -right-[10%] top-1/2 h-[120%] w-auto -translate-y-1/2 opacity-[.06]" />
      <div className="wrap relative">
        <div className="rv grid gap-6 pl-5 md:pl-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="kicker text-dim"><span className="lamp" />Bundle deals</p>
            <h2 className="h2 mt-4">Four washes. One ticket.</h2>
          </div>
          <p className="max-w-[46ch] text-[18px] text-glow/85">Prepay four washes for better value and faster repeat visits. {BUNDLE_NOTE}</p>
        </div>
        <ul className="mt-12 grid gap-3">
          {BUNDLES.map((b, i) => (
            <li key={b.title} className="rv group flex items-stretch overflow-hidden rounded-[6px] bg-paper text-ink transition-transform duration-300 hover:translate-x-2" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-1 px-5 py-4 md:px-8">
                <p className="font-display text-[26px] font-extrabold uppercase leading-none md:text-[32px]">{b.title}</p>
                <p className="text-[15px] text-grey">{b.kind} · {b.badge}</p>
              </div>
              <div className="relative flex w-[34%] max-w-[200px] shrink-0 flex-col items-center justify-center border-l-[3px] border-dotted border-ink/30 bg-concrete px-3 py-3">
                <span className="absolute -left-[11px] -top-[11px] h-5 w-5 rounded-full bg-night2" />
                <span className="absolute -bottom-[11px] -left-[11px] h-5 w-5 rounded-full bg-night2" />
                <p className="tnum font-display text-[36px] font-extrabold leading-none md:text-[44px]">${b.price}</p>
                <p className="text-[14px] text-grey">4 washes</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="rv mt-10 flex flex-wrap items-center gap-4 pl-5 md:pl-8">
          <Magnetic><FakeLink href="/bundle-deals" className="btn btn-neon">See bundle deals</FakeLink></Magnetic>
          <p className="text-[16px] text-dim">The Washworld app is the fastest way to buy and redeem.</p>
        </div>
      </div>
    </section>
  );
}

/* ── More than a wash + the app ── */
function AppAndExtras() {
  return (
    <section className="lane kerb-top relative bg-paper py-24 text-ink md:py-32" style={light}>
      <div className="mark-tile-light absolute inset-0" />
      <div className="wrap relative grid gap-12 pl-5 md:pl-8 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="rv">
          <h2 className="h2 max-w-[9ch]">More than a wash.</h2>
          <ul className="mt-10 border-t-2 border-ink">
            {EXTRAS.map((e) => (
              <li key={e.t} className="flex flex-col gap-1 border-b border-ink/20 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="flex items-center gap-3 font-display text-[26px] font-extrabold uppercase"><Drop color="#2C7FC1" className="h-6 w-auto" />{e.t}</span>
                <span className="pl-9 text-[16px] text-grey sm:pl-0 sm:text-right">{e.d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rv rounded-[6px] bg-night p-8 text-glow md:p-12">
          <p className="kicker text-dim"><span className="lamp" />The Washworld app</p>
          <p className="mt-4 font-display text-[52px] font-extrabold uppercase leading-[0.92] md:text-[68px]">Members wash for less.</p>
          <p className="mt-5 max-w-[40ch] text-[17px] text-glow/85">Exclusive promotions, bundle deals and a faster way through the bay, all in one app.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href={FACTS.appStore} target="_blank" rel="noopener" className="btn btn-neon">App Store</a></Magnetic>
            <Magnetic><a href={FACTS.googlePlay} target="_blank" rel="noopener" className="btn btn-ghost">Google Play</a></Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ + message ── */
function Questions() {
  const [open, setOpen] = useState<number>(-1);
  const { state, send } = useContact();
  const form = useRef<HTMLFormElement>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    send({ name: f.get("name"), email: f.get("email"), phone: f.get("phone"), message: `[Location: ${f.get("location") || "Any location"}]\n${f.get("message")}`, company_website: f.get("company_website") });
  };
  useEffect(() => { if (state === "done") form.current?.reset(); }, [state]);
  const field = "mt-2 w-full rounded-[4px] border-2 border-rule bg-night px-4 py-3.5 text-[16px] text-glow placeholder:text-dim focus:border-neon focus:outline-none";
  return (
    <section id="contact" className="lane kerb-top relative scroll-mt-24 bg-night py-24 md:py-32">
      <div className="wrap grid gap-14 pl-5 md:pl-8 lg:grid-cols-[1fr_1fr]">
        <div className="rv">
          <h2 className="h2">Asked at the bay.</h2>
          <div className="mt-10">
            {FAQS.map(([q, a], i) => (
              <div key={q} className="border-b border-rule">
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex min-h-[64px] w-full items-center gap-4 py-4 text-left">
                  <span className="tnum font-display text-[22px] font-extrabold text-neon">0{i + 1}</span>
                  <span className="flex-1 text-[18px] font-semibold">{q}</span>
                  <span className={`text-[22px] text-dim transition-transform duration-300 ${open === i ? "rotate-90" : ""}`} aria-hidden="true">→</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="min-h-0 overflow-hidden"><p className="pb-5 pl-10 text-[17px] text-glow/85">{a}</p></div></div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[17px] text-dim">Call <a href={FACTS.phoneHref} className="ulink text-glow">{FACTS.phone}</a> or email <a href={`mailto:${FACTS.email}`} className="ulink text-glow">{FACTS.email}</a>.</p>
        </div>
        <form ref={form} onSubmit={submit} className="rv self-start rounded-[6px] border-2 border-rule bg-night2 p-6 md:p-10">
          <p className="font-display text-[40px] font-extrabold uppercase leading-none">Send a message</p>
          <p className="mt-2 text-[16px] text-dim">For anything urgent at a wash, please call.</p>
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-[15px] font-semibold">Name<input required name="name" autoComplete="name" className={field} /></label>
            <label className="text-[15px] font-semibold">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
            <label className="text-[15px] font-semibold">Phone (optional)<input type="tel" name="phone" autoComplete="tel" className={field} /></label>
            <label className="text-[15px] font-semibold">Location
              <select name="location" className={field} defaultValue="Any location">
                <option>Any location</option>
                {PLACES.map((l) => <option key={l.slug}>{l.name}</option>)}
              </select>
            </label>
            <label className="text-[15px] font-semibold sm:col-span-2">Message<textarea required name="message" rows={4} className={field} /></label>
          </div>
          {state === "done" && <p className="mt-6 rounded-[4px] bg-night p-4 text-[16px]" role="status">Thanks, your message is in. We'll get back to you soon.</p>}
          {state === "error" && <p className="mt-6 rounded-[4px] bg-neon/15 p-4 text-[16px] text-neon2" role="alert">That didn't send. Please try again or call {FACTS.phone}.</p>}
          <button type="submit" disabled={state === "sending"} className="btn btn-neon mt-7 w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
        </form>
      </div>
    </section>
  );
}
