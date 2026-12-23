import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DriftFlower } from "./MorphBlob";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { pop } from "../lib/desk";
import { PickUp } from "./ScrollScene";

/* The notebook on the desk: an open sketchbook with my writing. Pages turn. */

const MEDIUM = "https://medium.com/@tejaswigoud.01";
const pages = [
  {
    kicker: "Article · Medium",
    title: "Boosting Sales: Ways to Reduce Cart Abandonment Among Our Target Customers",
    body: "Notes on why carts get left behind — and what the experience can do about it.",
    link: MEDIUM,
    cta: "Read it on Medium",
  },
  {
    kicker: "More notes",
    title: "There's more in the notebook.",
    body: "Every article I've written lives on Medium — new pages get added as I go.",
    link: MEDIUM,
    cta: "Open my Medium",
  },
];

export function Notebook() {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const turn = (to: number) => {
    if (to < 0 || to >= pages.length || to === page) return;
    setDir(to > page ? 1 : -1);
    setPage(to);
    pop(1.4);
  };
  const p = pages[page];

  return (
    <section id="notebook" aria-labelledby="notebook-title" className="relative isolate overflow-x-clip px-5 py-24 md:px-8 md:py-32">
      <DriftFlower className="-right-[6vw] top-[10%] w-[24vw] max-w-[360px] opacity-[0.16]" offset={2.2} />
      <p className="label">Notebook</p>
      <h2 id="notebook-title" className="display mt-4 text-[clamp(34px,4.4vw,68px)] font-bold">
        Notes in<br />the margins<span className="text-accent">.</span>
      </h2>

      <PickUp className="mx-auto mt-12 max-w-[1040px] md:mt-16">
      <div className="relative" style={{ perspective: 1800 }}>
        <div className="grid overflow-hidden rounded-[10px] bg-paper shadow-[0_30px_50px_-34px_rgba(31,36,41,.55)] md:grid-cols-2">
          {/* left page: contents */}
          <div className="notebook-page relative border-b border-line p-7 md:border-b-0 md:border-r md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Contents</p>
            <ol className="mt-5 space-y-2">
              {pages.map((pg, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => turn(i)}
                    aria-current={i === page ? "page" : undefined}
                    className={`flex w-full items-baseline gap-3 text-left transition-colors ${i === page ? "text-accent" : "text-ink/80 hover:text-ink"}`}
                  >
                    <span className="font-mono text-[12px]">p.{i + 1}</span>
                    <span className="font-display text-[17px] font-semibold leading-snug tracking-[-0.01em]">{pg.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-10 font-['Dancing_Script',cursive] text-[22px] text-mute">— T.</p>
          </div>

          {/* right page: turns */}
          <div className="notebook-page relative min-h-[320px] p-7 md:p-10" style={{ transformStyle: "preserve-3d" }}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.article
                key={page}
                custom={dir}
                initial={reduce ? { opacity: 0 } : { rotateY: dir > 0 ? 70 : -70, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { rotateY: dir > 0 ? -70 : 70, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "0% 50%" }}
                className="flex h-full flex-col"
                aria-live="polite"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.kicker}</p>
                <h3 className="mt-3 font-display text-[clamp(22px,2.4vw,32px)] font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-ink/75">{p.body}</p>
                <a
                 
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink py-2 pl-4 pr-2 text-[14px] font-medium text-ivory"
                >
                  {p.cta}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory/15">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              </motion.article>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between font-mono text-[12px] text-mute">
              <button type="button" onClick={() => turn(page - 1)} disabled={page === 0} aria-label="Previous page" className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:border-ink disabled:opacity-30">
                <ArrowLeft size={15} />
              </button>
              <span>
                {page + 1} / {pages.length}
              </span>
              <button type="button" onClick={() => turn(page + 1)} disabled={page === pages.length - 1} aria-label="Next page" className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:border-ink disabled:opacity-30">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* spiral binding */}
        <div aria-hidden className="pointer-events-none absolute inset-y-6 left-1/2 hidden -translate-x-1/2 flex-col justify-between md:flex">
          {Array.from({ length: 11 }).map((_, i) => (
            <span key={i} className="h-3 w-7 rounded-full border-2 border-ink/50 bg-ivory" />
          ))}
        </div>
      </div>
      </PickUp>
    </section>
  );
}
