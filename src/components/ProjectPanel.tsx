import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { holdScroll, releaseScroll } from "../lib/scroll";
import { ArrowUpRight, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type RefObject } from "react";
import type { Project } from "../data/content";
import { BuildTower, CaseHero, ScreensStrip } from "./CaseSections";
import { Cost, Credits, Deliver, How, Intro, Payoff, Problem, Prototype, Shift, StoryHead, Talk, Trust, Walk } from "./StorySections";
import { stories } from "../data/caseStudy";
import { projects } from "../data/content";




/* ---------- case-study motion ---------- */
// easing: a fast start that settles very softly
const kEase = [0.21, 1, 0.34, 1] as const;
const COLS = 6;
const OPEN = 1.5; // seconds for the shutter to rise, hold and lift
const SHOW = 0.78; // when the case study appears behind the lifting shutter

const ScrollCtx = createContext<RefObject<HTMLDivElement | null> | null>(null);

/** Six vertical slats sweep up over the page, hold on the project name, then lift away. */
function Shutter({ title, index }: { title: string; index: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80] flex">
      {Array.from({ length: COLS }, (_, i) => (
        <motion.span
          key={i}
          className="relative h-full flex-1 border-r border-ivory/[0.06] last:border-r-0"
          style={{ background: i % 2 ? "#1F2429" : "#1F2429" }}
          initial={{ y: "100%" }}
          animate={{ y: ["100%", "0%", "0%", "-100%"], transition: { duration: OPEN, times: [0, 0.34, 0.56, 1], ease: [kEase, "linear", kEase] as never, delay: i * 0.045 } }}
          exit={{ y: ["100%", "0%", "0%", "-100%"], transition: { duration: 1.15, times: [0, 0.42, 0.52, 1], ease: [kEase, "linear", kEase] as never, delay: (COLS - 1 - i) * 0.04 } }}
        >
          {/* a thin violet seam on one slat, like light catching glass */}
          {i === 3 && <span className="absolute inset-y-0 left-0 w-px bg-accent/60" />}
        </motion.span>
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center text-ivory">
        <motion.span
          className="font-mono text-[12px] uppercase tracking-[0.2em] text-ivory/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], transition: { duration: OPEN, times: [0.2, 0.34, 0.52, 0.62] } }}
          exit={{ opacity: 0 }}
        >
          Case study {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </motion.span>
        <span className="mt-3 block overflow-hidden pb-[0.08em]">
          <motion.span
            className="display block text-[clamp(36px,6vw,96px)] font-bold"
            initial={{ y: "110%" }}
            animate={{ y: ["110%", "0%", "0%", "-110%"], transition: { duration: OPEN, times: [0.18, 0.36, 0.52, 0.66], ease: [kEase, "linear", kEase] as never } }}
            exit={{ y: "110%", transition: { duration: 0.01 } }}
          >
            {title}
          </motion.span>
        </span>
      </div>
    </div>
  );
}

/** A section that rises and un-clips as you scroll to it — tied to scroll with a soft lag. */
function ScrubSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const container = useContext(ScrollCtx);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ container: container ?? undefined, target: ref, offset: ["start end", "start 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const y = useTransform(p, [0, 1], [90, 0]);
  const opacity = useTransform(p, [0, 0.6], [0.1, 1]);
  const clipPath = useTransform(p, [0, 1], ["inset(32% -6% -6% -6% round 28px)", "inset(-6% -6% -6% -6% round 0px)"]);
  return (
    <motion.section ref={ref} className={className} style={reduce ? undefined : { y, opacity, clipPath }}>
      {children}
    </motion.section>
  );
}





export function ProjectPanel({ project, onClose, onOpen }: { project: Project; onClose: () => void; onOpen?: (id: string) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<{ src: string; caption: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const story = stories[project.id];

  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    holdScroll();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      releaseScroll();
      returnTo?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return zoom ? setZoom(null) : onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("a[href],button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, zoom]);

  return (
    <div ref={dialogRef} className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <Shutter title={project.title} index={index} />
      {/* the case study sits behind the shutter and appears as it lifts; on close it vanishes while covered */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.01, delay: SHOW - 0.3 } }}
        exit={{ opacity: 0, transition: { duration: 0.01, delay: 0.5 } }}
      >
      <div className="absolute inset-0 bg-ivory" />
      <ScrollCtx.Provider value={scrollRef}>
      <div ref={scrollRef} data-lenis-prevent className="relative h-full overflow-y-auto overscroll-contain">
        {/* top bar */}
        <motion.div className="sticky top-0 z-20 flex items-center justify-between bg-ivory/90 px-5 py-4 backdrop-blur md:px-8 md:py-5" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: kEase, delay: SHOW + 0.25 }}>
          <span className="label">Case study · {project.title}</span>
          <button ref={closeRef} onClick={onClose} className="group flex h-11 items-center gap-2 rounded-full border border-line bg-paper pl-4 pr-1.5 transition-colors hover:bg-ink hover:text-ivory">
            <span className="font-mono text-[12px] uppercase tracking-[0.14em]">Close</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-ivory transition-transform duration-500 group-hover:rotate-90 group-hover:bg-accent">
              <X size={15} />
            </span>
          </button>
        </motion.div>

        <div className="mx-auto w-full max-w-[1180px] px-5 pb-24 md:px-8">
          {/* 01 — the cover: giant title behind the device */}
          <div className="pt-2 md:pt-4">
            <CaseHero project={project} delay={SHOW} />
          </div>

          {story ? (
            <>
              {/* intro */}
              <motion.div className="mt-14" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: kEase, delay: SHOW + 0.4 }}>
                <Intro project={project} story={story} />
              </motion.div>
              <ScrubSection className="mt-28"><Problem story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><Cost story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><Shift story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><How story={story} /></ScrubSection>
              {project.prototype?.trim() && <ScrubSection className="mt-28"><Prototype project={project} /></ScrubSection>}

              {/* the screens, scrolling by in their devices */}
              <ScrubSection className="mt-28">
                <StoryHead label="The screens" headline="The whole product, screen by screen." />
                <div className="grid-paper mt-8 rounded-[24px] border border-line">
                  <ScreensStrip project={project} onZoom={setZoom} />
                </div>
              </ScrubSection>

              {/* the design process as a tower of blocks */}
              <ScrubSection className="mt-28">
                <StoryHead label="The process" headline="Built block by block." sub="From the idea and the people at the base to the design system on top." />
                <BuildTower project={project} onZoom={setZoom} />
              </ScrubSection>

              <ScrubSection className="mt-28"><Deliver story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><Walk project={project} story={story} onZoom={setZoom} /></ScrubSection>
              <ScrubSection className="mt-28"><Trust story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><Payoff story={story} /></ScrubSection>
              <ScrubSection className="mt-28"><Credits story={story} /></ScrubSection>
            </>
          ) : null}

          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="group mt-14 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-ivory">
              View live project
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </a>
          )}

          <ScrubSection className="mt-28">
            <Talk next={next} onNext={onOpen && next ? () => onOpen(next.id) : undefined} />
          </ScrubSection>
        </div>
      </div>
      </ScrollCtx.Provider>
      </motion.div>

      {/* screenshot lightbox */}
      <AnimatePresence>
        {zoom && (
          <motion.button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Close screenshot"
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-3 bg-ink/85 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img src={zoom.src} alt={zoom.caption} className="max-h-[85vh] max-w-full rounded-[12px] shadow-2xl" initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} />
            <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-ivory/70">{zoom.caption} · click to close</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
