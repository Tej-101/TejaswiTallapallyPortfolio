import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

/*
  A tower of building blocks: one chunky block per step of the design flow, stacked from
  the ground up with slightly different widths and offsets, each with a top and side face.
  Hover nudges a block out; the selected block stays out with an accent ring.
*/

export type TBlock = { key: string; n: number; title: string; tag: string; thumb?: ReactNode; tone: number };

export const bTones = [
  { face: "#F4F5F7", side: "#D3D6DB", top: "#E8EAED", text: "#1F2429" },
  { face: "#DCE8F8", side: "#B4CDEE", top: "#C6D9F1", text: "#1F2429" },
  { face: "#95BBEA", side: "#7A9FD0", top: "#AECBEF", text: "#1F2429" },
  { face: "#1F2429", side: "#0F1215", top: "#353B42", text: "#F4F5F7" },
  { face: "#930500", side: "#6E0400", top: "#B0261B", text: "#FFFFFF" },
];

const pad = (n: number) => String(n).padStart(2, "0");
// a gentle, hand-stacked rhythm of widths (%) and offsets (%) — never perfectly aligned
const widths = [100, 88, 94, 82, 90, 78, 86, 74, 84, 72];
const offsets = [0, 7, 2, 11, 4, 13, 6, 15, 8, 16];

export function BlockTower({ blocks, active, onPick }: { blocks: TBlock[]; active: number; onPick: (i: number) => void }) {
  const reduce = useReducedMotion();
  return (
    <div className="btower relative" role="tablist" aria-label="Design flow, block by block">
      <motion.div className="flex flex-col-reverse" initial={reduce ? false : "off"} whileInView="on" viewport={{ once: true, amount: 0.2 }}>
        {blocks.map((b, i) => {
          const t = bTones[b.tone % bTones.length];
          const dark = t.text !== "#1F2429";
          const on = i === active;
          return (
            <motion.div
              key={b.key}
              className="relative"
              style={{ zIndex: i + 1, width: `${widths[i % widths.length]}%`, marginLeft: `${offsets[i % offsets.length]}%` }}
              custom={i}
              // stacked from the ground up, one block after another
              variants={{
                off: { y: -260, opacity: 0, rotate: i % 2 ? 5 : -5 },
                on: (k: number) => ({ y: 0, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 230, damping: 17, delay: k * 0.12 } }),
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onPick(i)}
                aria-label={`${pad(b.n)} — ${b.title}`}
                className={`bblock group relative block w-full text-left outline-none ${on ? "is-on" : ""}`}
                style={{ "--face": t.face, "--side": t.side, "--top": t.top, color: t.text } as CSSProperties}
              >
                <span aria-hidden className="bblock-top" />
                <span aria-hidden className="bblock-side" />
                <span className={`bblock-face relative flex h-full items-center gap-3 overflow-hidden rounded-[6px] px-3.5 ${on ? "ring-2 ring-accent ring-offset-2 ring-offset-ivory" : ""}`}>
                  <span aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background:repeating-linear-gradient(0deg,rgba(0,0,0,.025)_0_1px,transparent_1px_6px)]" />
                  <span className={`relative font-mono text-[11px] ${dark ? "text-[#95BBEA]" : "text-accent"}`}>{pad(b.n)}</span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate font-mono text-[9px] uppercase tracking-[0.14em] opacity-60">{b.tag}</span>
                    <span className="display block truncate text-[clamp(15px,1.5vw,19px)] font-bold leading-[1.2] pb-[2px] tracking-[-0.02em]">{b.title}</span>
                  </span>
                  {b.thumb && (
                    <span aria-hidden className={`relative hidden h-[78%] w-[64px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] sm:flex ${dark ? "bg-white/[0.07]" : "bg-black/[0.04]"}`}>
                      {b.thumb}
                    </span>
                  )}
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.div>
      <span aria-hidden className="bground" />
    </div>
  );
}
