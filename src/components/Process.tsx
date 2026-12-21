import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { processSteps } from "../data/content";
import { isReturnVisit } from "../lib/desk";

/* Process: a faint pixel plant grows in the background with the five steps —
   roots (Discover) → sprout (Explore) → leaves (Design) → bud (Develop) → tulip (Refine). */

const ENTER = 0.08; // a little scroll before the first step starts growing
const STEPS = processSteps.length;

/* 24 × 26 pixel layers. "." is empty; letters are colours (see COLOR). */
const BASE = [
  // pot, soil, seed, desk and a notebook — always there
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "......OOOOOOOOOOOO......",
  "......OssssseesssO......",
  ".......OggggggggO.......",
  ".......OggggggggO.....NN",
  ".......OggggggggO...NNNN",
  "........OOOOOOOO....NNNN",
  "DDDDDDDDDDDDDDDDDDDDDDDD",
  "dddddddddddddddddddddddd",
  "..d..................d..",
];
const ROOTS = [
  ...Array(19).fill("........................"),
  "..........RRR...........",
  ".........R..RR..........",
  "........R...R.R.........",
  ...Array(4).fill("........................"),
];
const SPROUT = [
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  ".........LL..LL.........",
  "........LLLSSLLL........",
  "...........SS...........",
  "...........SS...........",
  "...........SS...........",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
];
const LEAVES = [
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "...........SS..LLL......",
  "...........SS.LFFFL.....",
  "....LLL....SSLLLL.......",
  "...LFFFL...SS...........",
  "....LFFFLL.SS...........",
  "......LLLLLSS...........",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
];
const BUD = [
  "........................",
  "........................",
  "........................",
  "...........BB...........",
  "..........BBBB..........",
  "..........BBBB..........",
  "...........SS...........",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
];
const BLOOM = [
  "........................",
  "........TT.TT.TT........",
  "........TThTTTTT........",
  "........TTThTTTT........",
  "........TTTTTTTT........",
  ".........TTTTTT.........",
  "..........TTTT..........",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
  "........................",
];

const COLOR: Record<string, string> = {
  O: "#1F2429", // pot outline
  s: "#3A3F45", // soil
  e: "#930500", // seed
  g: "rgba(149,187,234,.55)", // glass pot, so the roots show
  N: "#95BBEA", // notebook
  D: "#1F2429", // desk top
  d: "#C9CDD2", // desk front
  R: "#5F6670", // roots
  S: "#1F2429", // stem
  L: "#1F2429", // leaf outline
  F: "#6B737D", // leaf fill
  B: "#930500", // bud
  T: "#930500", // tulip petals
  h: "#C2413A", // petal highlight
};

type Px = { x: number; y: number; c: string; on: number; off: number };

function layer(rows: string[], stage: number, opts: { order?: "up" | "out"; off?: number } = {}): Px[] {
  const px: Px[] = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && COLOR[ch] && px.push({ x, y, c: COLOR[ch], on: 0, off: opts.off ?? 99 })));
  if (stage < 0) return px.map((p) => ({ ...p, on: -1 }));
  // pixels appear one after another within the step: bottom-up, or from the flower's centre outwards
  const key = (p: Px) => (opts.order === "out" ? Math.hypot(p.x - 11.5, p.y - 6) : 26 - p.y + (p.x % 3) * 0.1);
  const sorted = [...px].sort((a, b) => key(a) - key(b));
  return sorted.map((p, i) => ({ ...p, on: stage + 0.05 + (i / sorted.length) * 0.75 }));
}

function Plant({ g }: { g: number }) {
  const pixels = useMemo(
    () => [
      ...layer(BASE, -1),
      ...layer(ROOTS, 0),
      ...layer(SPROUT, 1),
      ...layer(LEAVES, 2),
      ...layer(BUD, 3, { off: 4.1 }),
      ...layer(BLOOM, 4, { order: "out" }),
    ],
    [],
  );
  return (
    <svg viewBox="0 0 24 26" className="h-full w-full" shapeRendering="crispEdges" role="img" aria-label="A pixel plant on a desk that grows with each step">
      {pixels.map((p, i) => {
        const on = g >= p.on && g < p.off;
        return (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width={1.02}
            height={1.02}
            fill={p.c}
            style={{
              opacity: on ? 1 : 0,
              transform: on ? "scale(1)" : "scale(0.2)",
              transformBox: "fill-box",
              transformOrigin: "center",
              transition: "opacity .25s ease, transform .35s cubic-bezier(.16,1,.3,1)",
            }}
          />
        );
      })}
    </svg>
  );
}

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [g, setG] = useState(0); // growth 0 → 5
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const v = Math.max(0, Math.min(STEPS, ((p - ENTER) / (1 - ENTER)) * STEPS * 1.04));
    setG(Math.round(v * 100) / 100);
  });
  const active = Math.min(STEPS - 1, Math.floor(g));
  const shown = reduce || isReturnVisit ? STEPS : g;

  // text: one block at a time in the centre. Each step holds, then the next one lifts in
  // from below while the current one lifts away — they never share the same space.
  const i0 = Math.min(STEPS - 1, Math.floor(g));
  const f = g - i0;
  const t = i0 >= STEPS - 1 ? 0 : Math.max(0, Math.min(1, (f - 0.62) / 0.38));
  const ease = t * t * (3 - 2 * t);
  const pos = i0 + ease; // 0 → 4, continuous
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const p = ENTER + ((i + 0.85) / (STEPS * 1.04)) * (1 - ENTER);
    window.scrollTo({ top: top + p * travel, behavior: "smooth" });
  };

  return (
    <section id="process" ref={ref} aria-labelledby="process-title" className="relative h-[420vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col px-5 pb-5 pt-20 md:px-8 md:pb-8 md:pt-24">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="process-title" className="label">
            Seed to bloom
          </h2>
          {isReturnVisit && (
            <p className="hidden font-display text-[15px] font-medium text-accent sm:block">Welcome back — it bloomed while you were away.</p>
          )}
          <p className="font-mono text-[12px] text-mute" aria-live="polite">
            {processSteps[active].n} / 0{STEPS}
          </p>
        </div>

        <div className="relative mt-4 min-h-0 flex-1 overflow-hidden md:mt-6">
          {/* the plant, softly in the background */}
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.13]">
            <div className="aspect-[24/26] h-full max-h-[640px] max-w-full">
              <div className="plant-art h-full w-full"><Plant g={shown} /></div>
            </div>
          </div>

          {/* the steps, centred, lifting through one by one */}
          <ol className="absolute inset-0">
            {processSteps.map((st, i) => {
              const d = i - pos; // 0 = centred, 1 = waiting below, -1 = gone above
              const vis = Math.max(0, 1 - Math.abs(d) * 1.8);
              return (
                <li
                  key={st.n}
                  aria-hidden={i !== active}
                  className="absolute inset-x-0 top-1/2 mx-auto flex max-w-[760px] flex-col items-center px-2 text-center"
                  style={{
                    transform: `translateY(calc(-50% + ${d * 62}svh))`,
                    opacity: vis,
                    visibility: vis < 0.02 ? "hidden" : "visible",
                  }}
                >
                  <span className="font-mono text-[12px] text-accent">{st.n}</span>
                  <h3 className="display mt-2 text-[clamp(40px,6.4vw,104px)] font-bold">{st.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-[18px] font-semibold text-ink md:mt-4 md:text-[22px]">{st.line}</p>
                  <p className="mt-2 max-w-[50ch] text-[16px] font-medium leading-relaxed text-ink/90 md:text-[18px]">{st.detail}</p>
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {st.outputs.map((o) => (
                      <li key={o} className="rounded-full border border-ink/30 bg-ivory/80 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
                        {o}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>

        {/* step rail */}
        <ol className="mt-4 grid grid-cols-5 gap-2 md:mt-6 md:gap-3">
          {processSteps.map((st, i) => {
            const fill = Math.max(0, Math.min(1, g - i));
            return (
              <li key={st.n}>
                <button type="button" onClick={() => goTo(i)} className="group w-full text-left" aria-label={`Go to step ${st.n}: ${st.title}`}>
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-ink/10">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: `${fill * 100}%` }} />
                  </span>
                  <span className={`mt-2 flex items-baseline gap-2 text-[13px] md:text-[15px] ${i === active ? "text-ink" : "text-mute group-hover:text-ink"}`}>
                    <span className="font-mono text-[11px]">{st.n}</span>
                    <span className="hidden font-medium sm:inline">{st.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
