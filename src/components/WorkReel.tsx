import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "framer-motion";
import { Amphora, ArrowUpRight, ChefHat, Droplet, Flame, Gamepad2, HeartPulse, Lock, Mic, PawPrint, RotateCcw, SkipBack, SkipForward, type LucideIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { scrollToTarget } from "../lib/scroll";
import { projects, type Project } from "../data/content";
import { pop } from "../lib/desk";

/* Works as a mixtape. Side A: scrolling down plays the tape — the covers slide past
   sideways, the reels turn while you scroll, and the deck shows the current track.
   Side B: the full track list. */

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");
const N = projects.length;

/* Each project's logo mark, used as its thumbnail. Tiles stay in the site palette
   (black, Sangria, Cornflower, paper) so the reel reads as one set.
   To use a real logo file instead, add it to LOGO_FILES (path in /public). */
const LOGOS: Record<string, { Icon: LucideIcon; bg: string; fg: string; sub: string }> = {
  podium: { Icon: Mic, bg: "#1F2429", fg: "#F4F5F7", sub: "Speaking coach" },
  pawsandtails: { Icon: PawPrint, bg: "#95BBEA", fg: "#1F2429", sub: "Pet adoption" },
  eduquest: { Icon: Gamepad2, bg: "#930500", fg: "#F4F5F7", sub: "Learn by questing" },
  ghara: { Icon: Amphora, bg: "#F4F5F7", fg: "#1F2429", sub: "Atelier" },
  tastyconnect: { Icon: ChefHat, bg: "#1F2429", fg: "#F4F5F7", sub: "Cook together" },
  hearthforge: { Icon: Flame, bg: "#95BBEA", fg: "#1F2429", sub: "Budget apps" },
  carebridge: { Icon: HeartPulse, bg: "#930500", fg: "#F4F5F7", sub: "Patient care" },
  siply: { Icon: Droplet, bg: "#F4F5F7", fg: "#1F2429", sub: "Stay hydrated" },
};
const LOGO_FILES: Record<string, string> = {
  // e.g. podium: "images/logos/podium.svg",
};

function Tile({ p, big }: { p: Project; big: boolean }) {
  const L = LOGOS[p.id] ?? { Icon: Mic, bg: "#1F2429", fg: "#F4F5F7", sub: p.category };
  const file = LOGO_FILES[p.id];
  // one real screen of the project, revealed on hover (never for locked projects)
  const preview = p.device?.locked ? undefined : p.device?.slides?.[0] ?? p.device?.scroll ?? p.visual.src;
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-ink/10" style={{ background: L.bg, color: L.fg }}>
      {file ? (
        <img src={file} alt="" draggable={false} className="w-[62%] object-contain" />
      ) : (
        <>
          <span
            className={`flex aspect-square items-center justify-center rounded-[28%] ${big ? "w-[34%]" : "w-[21%]"}`}
            style={{ background: L.fg, color: L.bg }}
          >
            <L.Icon className="h-[52%] w-[52%]" strokeWidth={1.8} />
          </span>
          <span className="mt-[5%] px-[8%] text-center font-display font-bold leading-none tracking-[-0.03em]" style={{ fontSize: big ? "clamp(22px,2.3vw,34px)" : "clamp(16px,1.5vw,22px)" }}>
            {p.title}
          </span>
          <span className="mt-2 font-mono uppercase tracking-[0.14em] opacity-60" style={{ fontSize: big ? 11 : 9 }}>
            {L.sub}
          </span>
        </>
      )}
      {preview && (
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <img src={preview} alt="" draggable={false} loading="lazy" className="h-full w-full object-cover object-top" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F2429]/85 to-transparent px-3 pb-2.5 pt-8 text-left font-display text-[13px] font-semibold text-[#F4F5F7]">{p.title}</span>
        </span>
      )}
      {big && (
        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: L.fg, color: L.bg }}>
          <ArrowUpRight size={17} />
        </span>
      )}
      {p.device?.locked && (
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory">
          <Lock size={11} /> Soon
        </span>
      )}
    </div>
  );
}

/* Just the tape: the reels spin while it's playing, and it flips between side A and side B. */
function Cassette({ playing, label, tone, side }: { playing: boolean; label: string; tone: string; side: "A" | "B" }) {
  // dark labels (Sangria) get light writing so the title stays readable
  const darkLabel = ["#930500", "#1F2429"].includes(tone.toUpperCase());
  const ink = darkLabel ? "#F4F5F7" : "#1F2429";
  const sideInk = darkLabel ? "#95BBEA" : "#930500";
  const spin = playing ? { rotate: 360 } : { rotate: 0 };
  const t = playing ? { duration: 2.4, repeat: Infinity, ease: "linear" as const } : { duration: 0.3 };
  const Reel = ({ cx }: { cx: number }) => (
    <motion.g style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }} animate={spin} transition={t}>
      <circle cx={cx} cy={50} r={13} fill="#F4F5F7" />
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <rect key={r} x={cx - 1.5} y={39} width={3} height={7} rx={1} fill="#1F2429" transform={`rotate(${r} ${cx} 50)`} />
      ))}
      <circle cx={cx} cy={50} r={3.5} fill="#1F2429" />
    </motion.g>
  );
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden>
      <rect className="tape-body" x="2" y="2" width="156" height="96" rx="10" fill="#1F2429" />
      <rect x="12" y="10" width="136" height="26" rx="4" fill={tone} />
      <text x="20" y="27.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11" fill={sideInk}>
        {side}
      </text>
      <text x="82" y="27.5" textAnchor="middle" fontFamily="Inter Tight Variable, Inter, sans-serif" fontWeight="700" fontSize="11" fill={ink}>
        {label}
      </text>
      <rect x="34" y="38" width="92" height="24" rx="12" fill="#353B42" />
      <Reel cx={52} />
      <Reel cx={108} />
      <path d="M40 98 L48 82 H112 L120 98" fill="#353B42" />
      <circle cx="62" cy="90" r="2.5" fill="#1F2429" />
      <circle cx="98" cy="90" r="2.5" fill="#1F2429" />
    </svg>
  );
}

/** One cover on the tape: slides in with a clip reveal and a little parallax inside. */
function Cover({ p, i, x, step, onOpen, onFocus }: { p: Project; i: number; x: MotionValue<number>; step: number; onOpen: () => void; onFocus: () => void }) {
  // how far this cover is from the centre of the stage, in covers (0 = centred)
  const d = useTransform(x, (v) => (v + i * step) / step);
  // covers wipe open from their left edge as they slide in from the right
  const clip = useTransform(d, [0.5, 1.9], ["inset(0% 0% 0% 0% round 6px)", "inset(0% 100% 0% 0% round 6px)"]);
  const labelO = useTransform(d, [0.8, 1.6], [1, 0]);
  const inner = useTransform(d, [-2, 0, 2], ["-12%", "0%", "12%"]);
  const scale = useTransform(d, [-1, 0, 1], [0.9, 1, 0.9]);
  const L = LOGOS[p.id];
  return (
    <motion.div className="relative h-full shrink-0" style={{ scale }}>
      <motion.button
        type="button"
        onClick={onOpen}
        onFocus={onFocus}
        data-cursor={p.device?.locked ? "Peek" : "Open"}
        aria-label={`${pad(i + 1)}. ${p.title} — ${p.category}. Open case study`}
        className="group relative block aspect-[4/5] h-[min(calc(100%-64px),97vw)] max-w-[78vw] overflow-hidden rounded-[6px] shadow-[0_30px_50px_-34px_rgba(31,36,41,.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        style={{ clipPath: clip }}
      >
        <motion.span className="absolute inset-[-14%]" style={{ x: inner }}>
          <span className="absolute inset-[12%]">
            <Tile p={p} big />
          </span>
        </motion.span>
      </motion.button>
      <motion.div className="mt-3 flex items-baseline gap-3" style={{ opacity: labelO }}>
        <span className="font-mono text-[12px] text-accent">A{i + 1}</span>
        <span className="truncate font-display text-[clamp(17px,1.6vw,22px)] font-semibold tracking-[-0.02em]">{p.title}</span>
        <span className="hidden truncate text-[14px] text-mute sm:inline">{L?.sub ?? p.category}</span>
      </motion.div>
    </motion.div>
  );
}

export function WorkReel({ onOpen }: { onOpen: (id: string) => void }) {
  const reduce = useReducedMotion();
  const [side, setSide] = useState<"A" | "B">("A");
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [step, setStep] = useState(400);
  const [padL, setPadL] = useState(0);
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);

  // measure how far the tape has to travel sideways
  useLayoutEffect(() => {
    const el = track.current;
    if (!el || side === "B") return;
    const measure = () => {
      const first = el.children[0] as HTMLElement | undefined;
      const second = el.children[1] as HTMLElement | undefined;
      const st = first && second ? second.offsetLeft - first.offsetLeft : 400;
      setStep(st);
      const btn = first?.querySelector("button") as HTMLElement | null;
      if (btn && el.parentElement) setPadL(Math.max(20, (el.parentElement.clientWidth - btn.offsetWidth) / 2));
      setTravel(Math.max(0, st * (N - 1)));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [side]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.35 });
  const x = useTransform(p, (v) => -v * travel);
  const bar = useTransform(p, (v) => `${v * 100}%`);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1))))));
  // the reels turn while the tape is moving
  const vel = useVelocity(scrollYProgress);
  const stopT = useRef<number>(0);
  useMotionValueEvent(vel, "change", (v) => {
    if (Math.abs(v) > 0.02) {
      setMoving(true);
      clearTimeout(stopT.current);
      stopT.current = window.setTimeout(() => setMoving(false), 220);
    }
  });

  const goTo = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    scrollToTarget(top + (Math.min(N - 1, Math.max(0, i)) / (N - 1)) * run);
  };
  const flip = () => {
    setSide((v) => (v === "A" ? "B" : "A"));
    pop(0.6);
    const sec = document.getElementById("work");
    if (sec) scrollToTarget(sec, { immediate: true });
  };

  const cur = projects[active];
  const curLogo = LOGOS[cur.id];
  const tone = side === "B" ? "#F4F5F7" : curLogo?.bg === "#1F2429" ? "#95BBEA" : curLogo?.bg ?? "#95BBEA";
  const pinned = side === "A" && !reduce;

  const header = (
    <div className="flex items-end justify-between gap-6 px-5 md:px-8">
      <div className="font-mono text-[12px] uppercase tracking-[0.12em]">
        <h2 id="work-title" className="text-accent">Side {side}</h2>
        <p className="mt-1 text-mute">{side === "A" ? `${N} tracks · scroll to play` : "Track list"}</p>
      </div>
      {side === "A" && (
        <p aria-hidden className="font-display text-[clamp(28px,4vw,56px)] font-bold leading-none tracking-[-0.04em] tabular-nums">
          {pad(active + 1)}
          <span className="text-mute/60">/{pad(N)}</span>
        </p>
      )}
    </div>
  );

  const deck = (
    <div className="mx-5 rounded-[22px] border border-line bg-paper p-3 shadow-[0_24px_40px_-34px_rgba(31,36,41,.5)] md:mx-auto md:w-full md:max-w-[980px] md:p-4">
      <div className="grid grid-cols-[92px_1fr] items-center gap-x-4 gap-y-3 md:grid-cols-[132px_1fr_auto] md:gap-6">
        <motion.button
          type="button"
          onClick={flip}
          aria-label={`Flip the tape to side ${side === "A" ? "B" : "A"}`}
          title="Flip the tape"
          className="h-[58px] w-[92px] md:h-[82px] md:w-[132px]"
          animate={{ rotateY: side === "A" ? 0 : 360 }}
          transition={{ duration: 0.7, ease }}
          whileHover={{ rotate: -3 }}
        >
          <Cassette side={side} playing={moving && side === "A"} label={side === "A" ? cur.title : "Track list"} tone={tone} />
        </motion.button>

        <div className="min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            {side === "B" ? (
              <motion.div key="side-b" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Side B · {N} tracks</p>
                <p className="mt-1 truncate font-display text-[clamp(19px,2.2vw,28px)] font-bold tracking-[-0.02em]">The full track list</p>
              </motion.div>
            ) : (
              <motion.div key={cur.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                  Track {pad(active + 1)} · {cur.category}
                </p>
                <p className="mt-0.5 truncate font-display text-[clamp(19px,2.2vw,28px)] font-bold tracking-[-0.02em]">{cur.title}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {side === "A" && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label="How far through the tape" aria-valuemin={1} aria-valuemax={N} aria-valuenow={active + 1}>
              <motion.div className="h-full rounded-full bg-accent" style={{ width: pinned ? bar : `${((active + 1) / N) * 100}%` }} />
            </div>
          )}
        </div>

        <div className="col-span-2 flex flex-wrap items-center justify-center gap-2 md:col-span-1">
          <button type="button" onClick={flip} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink">
            <RotateCcw size={13} /> Side {side === "A" ? "B" : "A"}
          </button>
          {side === "A" && (
            <>
              <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous project" className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 disabled:opacity-30">
                <SkipBack size={18} fill="currentColor" />
              </button>
              <button
                type="button"
               
                onClick={() => onOpen(cur.id)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent pl-5 pr-2 text-[14px] font-medium text-ivory transition-transform hover:scale-[1.03]"
              >
                {cur.device?.locked ? "Take a peek" : "Open"}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/15">
                  <ArrowUpRight size={15} />
                </span>
              </button>
              <button type="button" onClick={() => goTo(active + 1)} disabled={active === N - 1} aria-label="Next project" className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 disabled:opacity-30">
                <SkipForward size={18} fill="currentColor" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      {pinned ? (
        <div ref={outer} style={{ height: `calc(100svh + ${travel}px)` }}>
          <div className="sticky top-0 flex h-[100svh] flex-col gap-4 overflow-hidden pb-4 pt-20 md:gap-6 md:pb-6 md:pt-24">
            {header}
            <div className="relative min-h-0 flex-1">
              <motion.div ref={track} className="flex h-full items-start gap-[4vw] md:gap-[3vw]" style={{ x, paddingLeft: padL }} aria-label="Projects on side A">
                {projects.map((pr, i) => (
                  <Cover key={pr.id} p={pr} i={i} x={x} step={step} onOpen={() => onOpen(pr.id)} onFocus={() => goTo(i)} />
                ))}
                <span aria-hidden className="w-[40vw] shrink-0" />
              </motion.div>
            </div>
            {deck}
          </div>
        </div>
      ) : (
        <div className="py-24 md:py-32">
          {header}
          {side === "A" && (
            <div ref={track} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8" aria-label="Projects on side A">
              {projects.map((pr, i) => (
                <button key={pr.id} type="button" onClick={() => onOpen(pr.id)} className="group relative aspect-[4/5] w-[min(72vw,360px)] shrink-0 snap-center overflow-hidden rounded-[6px]" aria-label={`Open ${pr.title} case study`} onFocus={() => setActive(i)}>
                  <Tile p={pr} big />
                </button>
              ))}
            </div>
          )}
          <div className="mt-8">{deck}</div>
          {/* side B: the full track list */}
          {side === "B" && (
            <motion.ol initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="mx-5 mt-8 md:mx-auto md:max-w-[980px]" aria-label="Track list">
              {projects.map((pr, i) => {
                const on = false;
                const L = LOGOS[pr.id];
                return (
                  <li key={pr.id} className={`group grid grid-cols-[40px_1fr_auto] items-center gap-3 border-b border-line px-2 py-3 transition-colors md:grid-cols-[56px_1fr_auto] md:px-4 ${on ? "bg-paper" : "hover:bg-paper/60"}`}>
                    <span className="font-mono text-[12px] text-accent">B{i + 1}</span>
                    <button type="button" onClick={() => onOpen(pr.id)} aria-label={`Open ${pr.title} case study`} className="flex min-w-0 items-center gap-3 text-left">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px]"
                        style={{ background: L?.bg, color: L?.fg, boxShadow: L?.bg === "#F4F5F7" ? "inset 0 0 0 1px rgba(31,36,41,.12)" : undefined }}
                      >
                        {L && <L.Icon size={18} />}
                      </span>
                      <span className="min-w-0">
                        <span className={`block truncate font-display text-[clamp(17px,1.8vw,22px)] font-semibold tracking-[-0.02em] ${on ? "text-accent" : ""}`}>
                          {pr.title} {pr.device?.locked && <Lock size={12} className="mb-0.5 inline text-mute" />}
                        </span>
                        <span className="block truncate text-[14px] text-mute">{pr.category}</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpen(pr.id)}
                      aria-hidden
                      tabIndex={-1}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-ink/60 transition hover:bg-ink hover:text-ivory"
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </li>
                );
              })}
            </motion.ol>
          )}
        </div>
      )}
    </section>
  );
}
