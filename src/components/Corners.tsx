import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { DriftFlower } from "./MorphBlob";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "../data/content";
import { RevealText } from "./Reveal";

/* "Curious corners": the questions people usually ask me, answered up front. */
const questions = [
  {
    q: "Why design and code?",
    a: "Because good ideas get lost in hand-offs. When I can sketch a flow in Figma in the morning and build it in React by the evening, nothing gets lost in translation — and I can feel when something is off before a user does.",
  },
  {
    q: "What does accessibility-first mean to you?",
    a: "Designing for keyboards, screen readers and low vision from the first wireframe, not as a fix at the end. I audit with WAVE and manual WCAG checks, test with screen readers, and I'm preparing for the CPACC certification.",
  },
  {
    q: "How do you work with engineers?",
    a: "As one of them. I write specs that can actually be built, join code reviews, and care about loading, empty and error states as much as the hero screen.",
  },
  {
    q: "How do you use AI in your work?",
    a: "As a collaborator for research, ideation and building. It lets me try more ideas, faster — then I spend my energy on the details that make something feel right.",
  },
  {
    q: "What are you looking for next?",
    a: "A team where design and engineering sit close together — UX, product design or design-engineer roles where I can own an experience end to end.",
  },
];

export function Corners() {
  const [open, setOpen] = useState<number | null>(0);
  const drawer = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  // the drawer slides out toward you as it scrolls up
  const { scrollYProgress } = useScroll({ target: drawer, offset: ["start 95%", "start 40%"] });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 26, mass: 0.4 });
  const dx = useTransform(p, [0, 1], [120, 0]);
  const clip = useTransform(p, (v) => `inset(0% 0% 0% ${(1 - v) * 40}%)`);
  return (
    <section id="corners" aria-labelledby="corners-title" className="relative isolate overflow-x-clip px-5 py-24 md:px-8 md:py-32">
      <DriftFlower className="-left-[8vw] bottom-[4%] w-[22vw] max-w-[320px] opacity-40" color="var(--color-accent)" outlineOnly offset={0.6} />
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="label">Desk drawer</p>
          <RevealText as="h2" text={"Asked\noften."} className="display mt-4 text-[clamp(34px,4.4vw,68px)] font-bold" />
          <p className="mt-5 max-w-[36ch] text-[17px] text-mute">
            Didn&rsquo;t find yours?{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
              Ask me directly
            </a>
            .
          </p>
        </div>

        <motion.ul ref={drawer} className="border-b border-line md:col-span-7" style={reduce ? undefined : { x: dx, clipPath: clip }}>
          {questions.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={item.q}
                className="border-t border-line"
                initial={reduce ? false : { opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
              >
                <h3>
                  <button
                    type="button"
                   
                    aria-expanded={isOpen}
                    aria-controls={`corner-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className="font-mono text-[12px] text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-display text-[clamp(20px,1.9vw,26px)] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{item.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-accent bg-accent text-ivory" : "border-line text-ink"}`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`corner-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[58ch] pb-7 pl-[42px] text-[17px] leading-relaxed text-ink/75">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
