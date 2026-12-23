import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { DriftFlower } from "./MorphBlob";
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

/** The "past desks" ticker: drifts on its own, speeds up with your scroll and turns around when you scroll back. */
function Ticker() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(vel, [-2500, 0, 2500], [-5, 0, 5], { clamp: false });
  const dir = useRef(1);
  const skew = useTransform(vel, [-3000, 3000], [6, -6]);
  useAnimationFrame((_, delta) => {
    const el = track.current;
    if (!el || reduce) return;
    const half = el.scrollWidth / 2;
    const b = boost.get();
    if (b < -0.2) dir.current = -1;
    else if (b > 0.2) dir.current = 1;
    let v = x.get() - dir.current * (40 + Math.abs(b) * 120) * (Math.min(delta, 50) / 1000);
    if (v <= -half) v += half;
    if (v > 0) v -= half;
    x.set(v);
  });
  return (
    <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <motion.ul ref={track} className="flex w-max items-center gap-10 py-2 pr-10" style={{ x, skewX: reduce ? 0 : skew }} aria-label={places.join(", ")}>
        {[...places, ...places].map((p, i) => (
          <li key={i} aria-hidden={i >= places.length} className="flex items-center gap-10 whitespace-nowrap pr-0 font-display text-[clamp(24px,2.6vw,40px)] font-semibold tracking-[-0.02em] text-ink/80">
            {p}
            <span className="h-2.5 w-2.5 rounded-full bg-cornflower" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export function Numbers() {
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="relative isolate overflow-x-clip px-5 pb-20 pt-24 md:px-8 md:pb-28 md:pt-32">
      <DriftFlower className="-right-[8vw] top-[6%] w-[30vw] max-w-[420px] opacity-[0.18]" offset={1.2} />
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
            initial={{ opacity: 0, y: -60, scale: 1.12, rotate: [-9, 7, -6, 8][i] }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: [-1.2, 0.8, -0.6, 1.1][i] }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ type: "spring", stiffness: 210, damping: 17, mass: 0.9, delay: i * 0.14 }}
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
        <Ticker />
      </div>
    </section>
  );
}
