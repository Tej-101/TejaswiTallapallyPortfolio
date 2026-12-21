import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { projects, type Project } from "../data/content";
import { Visual } from "./Artwork";
import { DeviceStage } from "./Device";
import { RevealText } from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Left: one physical card in the stack ---------- */
function ProjectCard({ project, i, a, isActive, onOpen }: { project: Project; i: number; a: MotionValue<number>; isActive: boolean; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  const local = useTransform(a, (v) => v - i);
  const y = useTransform(local, [-1, 0, 1, 2, 3], reduce ? ["0%", "0%", "0%", "0%", "0%"] : [phone ? "0%" : "112%", "0%", "-7%", "-13%", "-18%"]);
  const x = useTransform(local, [-1, 0, 1], reduce || !phone ? ["0%", "0%", "0%"] : ["118%", "0%", "0%"]);
  const scale = useTransform(local, [-1, 0, 1, 2, 3], [1, 1, 0.9, 0.82, 0.76]);
  const rotate = useTransform(local, [-1, 0, 1, 2, 3], reduce ? [0, 0, 0, 0, 0] : [6, 0, -4, 3, -2]);
  const rotateX = useTransform(local, [-1, -0.45, 0, 1], reduce ? [0, 0, 0, 0] : [-38, -10, 0, 8]);
  const opacity = useTransform(local, [-1, -0.75, 0, 2.4, 3.4], [0, 1, 1, 1, 0]);
  const shade = useTransform(local, [0, 1, 2.5], [0, 0.4, 0.6]);


  return (
    <motion.div
      className="absolute inset-0"
      style={{ x, y, scale, rotate, rotateX, opacity, zIndex: i + 1, transformPerspective: 1200, pointerEvents: isActive ? "auto" : "none" }}
      aria-hidden={!isActive}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        tabIndex={isActive ? 0 : -1}
        data-cursor="Open"
        aria-label={`${project.title} — ${project.category}`}
        className="is-color group relative block h-full w-full overflow-hidden rounded-[28px] bg-ink text-left shadow-[0_50px_80px_-40px_rgba(31,36,41,.55)]"
      >
        <motion.div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]">
          {project.device ? (
            <DeviceStage device={project.device} alt={project.visual.alt} compact />
          ) : (
            <Visual visual={project.visual} className="h-full w-full" sizes="(min-width: 768px) 46vw, 80vw" />
          )}
        </motion.div>

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 md:p-5">
          <span className="rounded-full bg-ivory/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink backdrop-blur md:text-[12px]">
            {project.category}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-ivory">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <motion.div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: shade }} />
      </motion.button>
    </motion.div>
  );
}

/* ---------- Right: synchronised text ---------- */
function ProjectInfo({ project, i, onOpen }: { project: Project; i: number; onOpen: () => void }) {
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
  return (
    <motion.div
      key={project.id}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
    >
      <motion.p variants={item} className="label">
        Project {pad(i + 1)} / {pad(projects.length)}
      </motion.p>
      <h3 className="display mt-2 overflow-hidden pb-[0.06em] text-[clamp(30px,3.8vw,64px)] [overflow-wrap:anywhere] font-bold md:mt-3">
        <motion.span className="block" variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease } } }}>
          {project.title}
        </motion.span>
      </h3>
      <motion.p variants={item} className="mt-3 line-clamp-3 max-w-[48ch] text-[15px] text-ink/75 md:mt-5 md:line-clamp-none md:text-[17px]">
        {project.description}
      </motion.p>

      <motion.dl variants={item} className="mt-4 grid grid-cols-3 gap-x-4 border-t border-line pt-3 md:mt-7 md:pt-4">
        <div>
          <dt className="label">Role</dt>
          <dd className="mt-1 text-[13px] leading-snug md:text-[15px]">{project.role}</dd>
        </div>
        <div>
          <dt className="label">Category</dt>
          <dd className="mt-1 text-[13px] leading-snug md:text-[15px]">{project.category}</dd>
        </div>
        <div>
          <dt className="label">Year</dt>
          <dd className="mt-1 text-[13px] leading-snug md:text-[15px]">{project.year || "—"}</dd>
        </div>
      </motion.dl>

      <motion.ul variants={item} className="mt-3 flex flex-wrap gap-1.5 md:mt-5 md:gap-2" aria-label="Tools and technologies">
        {project.tools.map((t) => (
          <li key={t} className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] md:text-[12px]">
            {t}
          </li>
        ))}
      </motion.ul>

      <motion.div variants={item} className="mt-5 md:mt-8">
        <button type="button" onClick={onOpen} className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-ivory">
          Open case study
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-accent">
            <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}

export function Work({ onOpen }: { onOpen: (id: string) => void }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const n = projects.length;
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  // a = continuous project position (0 … n-1), with a little hold at both ends
  const a = useTransform(scrollYProgress, [0.04, 0.96], [0, n - 1], { clamp: true });
  const [active, setActive] = useState(0);
  useMotionValueEvent(a, "change", (v) => setActive(Math.round(v)));

  const goTo = (i: number) => {
    const el = pinRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const p = 0.04 + (i / (n - 1)) * 0.92;
    window.scrollTo({ top: top + p * travel, behavior: "smooth" });
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      <div className="relative px-5 pt-28 md:px-8 md:pt-40">
        <p className="label">Selected work</p>
        <RevealText as="h2" text={"Things I've imagined,\ndesigned & built."} className="display mt-4 max-w-[16ch] text-[clamp(34px,4.6vw,76px)] font-bold" />
      </div>

      <div ref={pinRef} className="relative" style={{ height: `${n * 70 + 40}vh` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-5 pt-20 md:px-8 md:pt-16">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-10">
            <div className="flex justify-center md:col-span-6">
              <div className="relative aspect-square w-[min(70vw,36svh)] md:w-[min(44vw,66svh)]">
                {projects.map((p, i) => (
                  <ProjectCard key={p.id} project={p} i={i} a={a} isActive={i === active} onOpen={() => onOpen(p.id)} />
                ))}
              </div>
            </div>
            <div className="relative min-h-[300px] md:col-span-6 md:col-start-7 md:min-h-[460px] lg:col-span-5 lg:col-start-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <ProjectInfo key={projects[active].id} project={projects[active]} i={active} onOpen={() => onOpen(projects[active].id)} />
              </AnimatePresence>
            </div>
          </div>

          {/* project index */}
          <nav aria-label="Projects" className="absolute inset-x-5 bottom-5 hidden items-center gap-6 md:inset-x-8 md:bottom-7 md:flex">
            <div className="h-px flex-1 bg-line">
              <motion.div className="h-px origin-left bg-ink" style={{ scaleX: scrollYProgress }} />
            </div>
            <ol className="flex gap-4">
              {projects.map((p, i) => (
                <li key={p.id}>
                  <button
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "true" : undefined}
                    className={`font-mono text-[12px] uppercase tracking-[0.12em] transition-colors ${i === active ? "text-ink" : "text-mute hover:text-ink"}`}
                  >
                    <span className={i === active ? "text-accent" : ""}>{pad(i + 1)}</span>{i === active ? ` ${p.title}` : ""}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
