import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { DriftFlower } from "./MorphBlob";
import { useRef, useState } from "react";
import { skillGroups } from "../data/content";
import { RevealText } from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/* Brick colours — the site's three colours. */
const palettes = [
  { block: "bg-ink text-ivory", brick: "bg-ink text-ivory" },
  { block: "bg-accent text-ivory", brick: "bg-accent text-ivory" },
  { block: "bg-[#3F6FB5] text-[#F4F5F7]", brick: "bg-[#3F6FB5] text-[#F4F5F7]" }, // a deeper Cornflower for the blocks
];
type Tone = (typeof palettes)[number];

/** Little bumps on top of a block, like a toy building brick. */
function Studs({ count, className }: { count: number; className: string }) {
  return (
    <span aria-hidden className="absolute -top-[7px] left-3 flex gap-2.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={`h-[7px] w-5 rounded-t-[4px] ${className}`} />
      ))}
    </span>
  );
}

/** One skill: a small brick that drops in. */
function Brick({ name, i, tone }: { name: string; i: number; tone: Tone }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -140, y: -50, scale: 0.6, rotate: (i % 2 ? 1 : -1) * (10 + (i % 3) * 4) }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 17, delay: 0.06 + i * 0.045 }}
      whileHover={{ y: -5 }}
      className="relative pt-[7px]"
    >
      <span className={`relative block rounded-[6px] px-4 py-3 font-display text-[16px] font-semibold tracking-[-0.02em] shadow-[0_6px_0_rgba(31,36,41,.18)] md:px-5 md:text-[18px] ${tone.brick}`}>
        <Studs count={Math.max(2, Math.min(4, Math.round(name.length / 4)))} className={tone.brick.split(" ")[0]} />
        {name}
      </span>
    </motion.li>
  );
}

/* Skills as a pyramid: foundations at the base, craft in the middle, design & AI near the top.
   Click any block and its sub-blocks (the skills) are laid out on the side. */
const ROWS: string[][] = [
  ["Design", "AI & data"],
  ["Frontend", "Backend", "Testing & practices"],
  ["Languages", "Databases & messaging", "Cloud & DevOps", "Tools & workflow"],
];
const ROW_TONE = [2, 1, 0]; // top cornflower, middle sangria, base black
const SHORT: Record<string, string> = {
  "Testing & practices": "Testing",
  "Databases & messaging": "Data",
  "Cloud & DevOps": "Cloud",
  "Tools & workflow": "Tools",
};

/** Drops a block into place as the section scrolls up: base row first, the capstone last. */
function Drop({ p, from, children, className = "" }: { p: MotionValue<number>; from: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const y = useTransform(p, [from, from + 0.22], [-160, 0], { clamp: true });
  const rotate = useTransform(p, [from, from + 0.22], [from * 20 - 8, 0], { clamp: true });
  const opacity = useTransform(p, [from, from + 0.08], [0, 1], { clamp: true });
  return (
    <motion.div className={className} style={reduce ? undefined : { y, rotate, opacity }}>
      {children}
    </motion.div>
  );
}

function PyramidBlock({ name, tone, active, onPick }: { name: string; tone: Tone; active: boolean; onPick: () => void }) {
  const g = skillGroups.find((x) => x.name === name)!;
  const bg = tone.block.split(" ")[0];
  return (
    <motion.button
      type="button"
      onClick={onPick}
      aria-pressed={active}
      aria-controls="pyramid-side"
      aria-label={`${g.name}: ${g.skills.length} skills`}
      className={`relative w-full rounded-[8px] px-1.5 pb-3 pt-4 text-center shadow-[0_7px_0_rgba(31,36,41,.24)] md:px-3 md:pb-4 md:pt-5 ${tone.block} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
      animate={{ y: active ? -10 : 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 17 }}
      whileHover={{ y: active ? -10 : -5 }}
    >
      <span aria-hidden className="absolute -top-[8px] left-[12%] right-[12%] flex justify-between">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[8px] w-[22%] rounded-t-[5px] ${bg}`} />
        ))}
      </span>
      {active && <span aria-hidden className="pointer-events-none absolute -inset-[5px] rounded-[11px] border-2 border-dashed border-accent" />}
      <span className="block font-display text-[clamp(11px,1.45vw,20px)] font-bold leading-[1.05] tracking-[-0.02em] [overflow-wrap:anywhere]">{SHORT[g.name] ?? g.name}</span>
      <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.12em] opacity-70 md:text-[10px]">{g.skills.length} blocks</span>
    </motion.button>
  );
}

export function Skills() {
  const [open, setOpen] = useState("Design");
  const rowOf = Math.max(0, ROWS.findIndex((r) => r.includes(open)));
  const tone = palettes[ROW_TONE[rowOf]];
  const g = skillGroups.find((x) => x.name === open) ?? skillGroups[0];
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start 95%", "end 60%"] });
  const sp = useSpring(scrollYProgress, { stiffness: 200, damping: 22, mass: 0.4 });

  return (
    <section aria-label="Toolkit" className="relative isolate overflow-x-clip px-5 pb-28 pt-24 md:px-8 md:pb-40 md:pt-32">
      <DriftFlower className="-left-[10vw] top-[30%] w-[26vw] max-w-[380px] opacity-50" color="var(--color-accent)" outlineOnly offset={3.1} />
      <p className="label">Building blocks</p>
      <RevealText as="h2" text={"Block\nby block."} className="display mt-4 text-[clamp(34px,4.4vw,68px)] font-bold" />
      <p className="mt-4 max-w-[46ch] text-[16px] text-mute md:text-[17px]">Pick up any block to see the pieces it&rsquo;s made of.</p>

      <div className="mt-14 grid items-center gap-10 md:mt-20 md:grid-cols-12 md:gap-12">
        {/* the pyramid */}
        <div className="md:col-span-7">
          <div ref={stack} className="mx-auto flex max-w-[720px] flex-col gap-4 md:gap-5">
            {/* capstone */}
            <div className="flex justify-center">
              <Drop p={sp} from={0.74} className="w-[25%]">
              <div className="relative rounded-[8px] bg-accent px-2 pb-3 pt-4 text-center text-ivory shadow-[0_7px_0_rgba(31,36,41,.24)] md:pt-5">
                <span aria-hidden className="absolute -top-[8px] left-[30%] h-[8px] w-[40%] rounded-t-[5px] bg-accent" />
                <span className="block font-display text-[clamp(12px,1.5vw,20px)] font-bold leading-tight">Tejaswi</span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.12em] opacity-70 md:text-[10px]">the builder</span>
              </div>
              </Drop>
            </div>
            {ROWS.map((row, r) => (
              <div key={r} className="flex justify-center gap-2 md:gap-3.5" style={{ paddingInline: `${(ROWS.length - 1 - r) * 12.5}%` }}>
                {row.map((name, k) => (
                  <Drop key={name} p={sp} from={(ROWS.length - 1 - r) * 0.2 + k * 0.05} className="min-w-0 flex-1">
                    <PyramidBlock name={name} tone={palettes[ROW_TONE[r]]} active={open === name} onPick={() => setOpen(name)} />
                  </Drop>
                ))}
              </div>
            ))}
            <div aria-hidden className="h-3 rounded-full bg-ink/10" />
          </div>
        </div>

        {/* the sub-blocks, laid out on the side */}
        <div id="pyramid-side" className="md:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={g.name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.4, ease }}>
              <h3 className="display text-[clamp(30px,3.2vw,48px)] font-bold">{g.name}</h3>
              <p className="mt-2 text-[16px] text-mute">{g.note}</p>
              <ul className="mt-7 flex flex-wrap gap-x-3 gap-y-4">
                {g.skills.map((sk, i) => (
                  <Brick key={sk.name} name={sk.name} i={i} tone={tone} />
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
