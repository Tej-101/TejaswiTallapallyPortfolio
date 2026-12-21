import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { RevealText } from "./Reveal";

/* Resume-backed numbers that count up when they scroll into view. */
const stats = [
  { value: 5, suffix: "+", label: "Years shipping product", note: "From automation tools to order systems at scale.", under: "Since 2020 — four teams, two countries." },
  { value: 4, suffix: "", label: "Industries", note: "Retail, healthcare, AI learning and B2B manufacturing.", under: "Orders at Target, claims at Optum." },
  { value: 40, suffix: "+", label: "Reusable components", note: "A React and TypeScript library that sped up front-end work by 35%.", under: "Built at Quantana, 2021–2023." },
  { value: 500, suffix: "K+", label: "Daily orders", note: "Handled by the services I build at Target.", under: "Releases went from 2 days to 4 hours." },
];

/* Places I've learned the craft — scrolls past like a ticker. */
const places = ["Target", "Optum – UnitedHealth Group", "Quantana", "Synergy Coatings", "Northeastern University", "GNITS Hyderabad", "AWS Certified Developer"];

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      <span aria-hidden>
        {n}
        <span className="text-accent">{suffix}</span>
      </span>
    </span>
  );
}

export function Numbers() {
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="relative px-5 pb-20 pt-24 md:px-8 md:pb-28 md:pt-32">
      <RevealText as="h2" text={"Pinned\nso far."} className="display mt-4 text-[clamp(34px,4.4vw,68px)] font-bold" />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            tabIndex={0}
            aria-label={`${s.value}${s.suffix} ${s.label}. ${s.note} Underneath: ${s.under}`}
            onClick={(e) => e.currentTarget.toggleAttribute("data-open")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.toggleAttribute("data-open"))}
            className="peel relative min-h-[230px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
            style={{ rotate: `${[-1.2, 0.8, -0.6, 1.1][i]}deg` }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* underneath: the extra fact */}
            <div aria-hidden className="absolute inset-0 flex items-end justify-end rounded-[4px] bg-cornflower-tint p-5 text-right">
              <span className="max-w-[58%] font-display text-[15px] font-semibold leading-snug text-ink">{s.under}</span>
            </div>
            {/* the note itself */}
            <div aria-hidden className="peel-front relative flex h-full min-h-[230px] flex-col rounded-[4px] bg-paper p-6 pb-12 pr-10 md:p-7 md:pb-12 md:pr-10">
              <span className="display text-[clamp(48px,5vw,72px)] font-bold">
                <Count to={s.value} suffix={s.suffix} />
              </span>
              <span className="mt-3 font-display text-[18px] font-semibold tracking-[-0.01em]">{s.label}</span>
              <span className="mt-1.5 max-w-[30ch] text-[15px] leading-snug text-mute">{s.note}</span>
            </div>
            {/* the curled corner */}
            <div aria-hidden className="peel-flap pointer-events-none absolute inset-0" />
          </motion.li>
        ))}
      </ul>

      <div className="mt-16 md:mt-20">
        <p className="label">Past desks</p>
        <div className="marquee relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track flex w-max items-center gap-10 py-2" aria-label={places.join(", ")}>
            {[...places, ...places].map((p, i) => (
              <li key={i} aria-hidden={i >= places.length} className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(24px,2.6vw,40px)] font-semibold tracking-[-0.02em] text-ink/80">
                {p}
                <span className="h-2.5 w-2.5 rounded-full bg-cornflower" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
