import { Link } from "@tanstack/react-router";
import { FACTS } from "@/lib/facts";
import { Mark } from "@/components/logo";

// 404: the only Washworld sign that ever says CLOSED. The real bays are all open.
export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-night">
      <div className="mark-tile absolute inset-0 opacity-60" />
      <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1fr_1fr] md:py-24">
        <div>
          <p className="kicker text-dim"><span className="lamp" />Error 404</p>
          <h1 className="mt-4 text-[72px] md:text-[120px]">Wrong <span className="text-neon">bay.</span></h1>
          <p className="mt-5 max-w-[44ch] text-[18px] text-glow/85">This page doesn't exist. It's the only thing closed around here: all five washes are still open. Questions? Call <a href={FACTS.phoneHref} className="ulink text-glow">{FACTS.phone}</a>.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-neon">Back to the homepage</Link>
            <a href={`mailto:${FACTS.email}`} className="btn btn-ghost">Email us</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[460px] rounded-[10px] border-2 border-rule bg-[#07090C] p-8 text-center" aria-hidden="true">
          <Mark className="mx-auto h-20 w-auto opacity-40" />
          <p className="flick mt-6 font-display text-[96px] font-extrabold uppercase leading-none text-transparent [-webkit-text-stroke:3px_#FF7A5F] [filter:drop-shadow(0_0_10px_rgba(255,90,60,.7))]">Closed</p>
          <p className="mt-4 text-[15px] text-dim">Just this page. Not the wash.</p>
        </div>
      </div>
    </section>
  );
}
