import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Amphora, ArrowUpRight, ChefHat, Droplet, Flame, Gamepad2, HeartPulse, Lock, Mic, Pause, PawPrint, Play, RotateCcw, SkipBack, SkipForward, type LucideIcon } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projects, type Project } from "../data/content";
import { pop } from "../lib/desk";

/* Works as a music player: project logos are the album covers in a cover-flow
   reel, a tape deck plays through them, and the playlist lists every track. */

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");
const N = projects.length;
const mod = (n: number) => ((n % N) + N) % N;
const SLOTS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const TRACK_MS = 5000; // how long each project "plays"
const fmt = (ms: number) => `0:${pad(Math.floor(ms / 1000))}`;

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

export function WorkReel({ onOpen }: { onOpen: (id: string) => void }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0); // unbounded; project = projects[mod(active)]
  const [playing, setPlaying] = useState(!reduce);
  const [side, setSide] = useState<"A" | "B">("A");
  const flip = () => {
    setSide((v) => (v === "A" ? "B" : "A"));
    pop(0.6);
  };
  const [w, setW] = useState(1200);
  const stage = useRef<HTMLDivElement>(null);
  const elapsed = useMotionValue(0);
  const [clock, setClock] = useState(0);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // the deck: elapsed time runs while playing; at the end of a track, the next one starts
  useAnimationFrame((_, delta) => {
    if (!playing || side === "B") return;
    let e = elapsed.get() + Math.min(delta, 64);
    if (e >= TRACK_MS) {
      e = 0;
      setActive((a) => a + 1);
    }
    elapsed.set(e);
  });
  useEffect(() => elapsed.on("change", (v) => setClock(Math.floor(v / 1000))), [elapsed]);
  const progress = useTransform(elapsed, (v) => `${(v / TRACK_MS) * 100}%`);

  const go = (to: number) => {
    elapsed.set(0);
    setActive(to);
  };

  // cover sizes by distance from the centre (the previous reel)
  const phone = w < 640;
  const big = phone ? { w: w * 0.56, h: w * 0.56 * 1.3 } : { w: Math.min(320, w * 0.22), h: Math.min(320, w * 0.22) * 1.32 };
  const mid = { w: big.w * 0.64, h: big.w * 0.64 * 1.3 };
  const small = { w: big.w * 0.54, h: big.w * 0.54 * 1.32 };
  const gap = phone ? 10 : 14;
  const size = (o: number) => (o === 0 ? big : Math.abs(o) === 1 ? mid : small);
  const left = (o: number) => {
    if (o === 0) return 0;
    const sgn = Math.sign(o);
    let x = big.w / 2 + gap;
    for (let k = 1; k < Math.abs(o); k++) x += size(k * sgn).w + gap;
    return sgn * (x + size(o).w / 2);
  };

  const cur = projects[mod(active)];
  const curLogo = LOGOS[cur.id];

  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden py-24 md:py-32">
      <div className="flex items-end justify-between gap-6 px-5 md:px-8">
        <div className="font-mono text-[12px] uppercase tracking-[0.12em]">
          <h2 id="work-title" className="text-accent">Side {side}</h2>
          <p className="mt-1 text-mute">{side === "A" ? `${N} tracks` : "Track list"}</p>
        </div>
      </div>

      {/* cover-flow reel */}
      <div ref={stage} hidden={side === "B"} className="relative mt-10 md:mt-12" style={{ height: big.h }} aria-roledescription="carousel" aria-label="Project covers">
        <AnimatePresence initial={false}>
          {SLOTS.map((o) => {
            const idx = active + o;
            const p = projects[mod(idx)];
            const sz = size(o);
            const isCentre = o === 0;
            return (
              <motion.button
                key={idx}
                type="button"
                aria-label={isCentre ? `Open ${p.title} case study` : `Play ${p.title}`}
                tabIndex={Math.abs(o) <= 1 ? 0 : -1}
                onClick={() => (isCentre ? onOpen(p.id) : go(idx))}
                className={`group absolute top-1/2 block overflow-hidden ${isCentre ? "z-10 shadow-[0_30px_50px_-30px_rgba(31,36,41,.6)]" : "z-0"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
                initial={{ opacity: 0, x: left(o > 0 ? o + 1 : o - 1) + w / 2 - sz.w / 2, y: -sz.h / 2, width: sz.w, height: sz.h }}
                animate={{ opacity: Math.abs(o) >= 4 ? 0 : 1, x: left(o) + w / 2 - sz.w / 2, y: -sz.h / 2, width: sz.w, height: sz.h }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.9, ease }}
                whileHover={isCentre ? undefined : { scale: 1.03 }}
              >
                <Tile p={p} big={isCentre} />
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* the tape deck */}
      <div className="mx-5 mt-10 rounded-[22px] border border-line bg-paper p-4 shadow-[0_24px_40px_-34px_rgba(31,36,41,.5)] md:mx-auto md:mt-12 md:max-w-[980px] md:p-5">
        <div className="grid items-center gap-4 md:grid-cols-[150px_1fr_auto] md:gap-6">
          <motion.button
            type="button"
            onClick={flip}
            aria-label={`Flip the tape to side ${side === "A" ? "B" : "A"}`}
            title="Flip the tape"
            className="mx-auto h-[88px] w-[140px] md:mx-0 md:h-[94px] md:w-[150px]"
            animate={{ rotateY: side === "A" ? 0 : 360 }}
            transition={{ duration: 0.7, ease }}
            whileHover={{ rotate: -3 }}
          >
            <Cassette
              side={side}
              playing={playing && side === "A"}
              label={side === "A" ? cur.title : "Track list"}
              tone={side === "B" ? "#F4F5F7" : curLogo?.bg === "#1F2429" ? "#95BBEA" : curLogo?.bg ?? "#95BBEA"}
            />
          </motion.button>

          <div className="min-w-0" aria-live="polite">
            <AnimatePresence mode="wait">
              {side === "B" ? (
              <motion.div key="side-b" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Side B · {N} tracks</p>
                <p className="mt-1 truncate font-display text-[clamp(22px,2.4vw,30px)] font-bold tracking-[-0.02em]">The full track list</p>
                <p className="truncate text-[14px] text-mute">Every project, in one list</p>
              </motion.div>
              ) : (
              <motion.div key={cur.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                  Track {pad(mod(active) + 1)} · {cur.category}
                </p>
                <p className="mt-1 truncate font-display text-[clamp(22px,2.4vw,30px)] font-bold tracking-[-0.02em]">{cur.title}</p>
                <p className="truncate text-[14px] text-mute">Tejaswi Tallapally · {cur.role}</p>
              </motion.div>
              )}
            </AnimatePresence>
            {/* progress */}
            <div hidden={side === "B"} className="mt-3 flex items-center gap-3 font-mono text-[11px] text-mute">
              <span className="w-8 tabular-nums">{fmt(clock * 1000)}</span>
              <div
                className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-ink/10"
                role="progressbar"
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={TRACK_MS / 1000}
                aria-valuenow={clock}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  elapsed.set(((e.clientX - r.left) / r.width) * TRACK_MS);
                }}
              >
                <motion.div className="absolute inset-y-0 left-0 rounded-full bg-accent" style={{ width: progress }} />
              </div>
              <span className="w-8 text-right tabular-nums">{fmt(TRACK_MS)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={flip}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink"
            >
              <RotateCcw size={13} /> Side {side === "A" ? "B" : "A"}
            </button>
            {side === "A" && (
            <>
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous project" className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5">
              <SkipBack size={18} fill="currentColor" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ivory transition-transform hover:scale-105"
            >
              {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next project" className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5">
              <SkipForward size={18} fill="currentColor" />
            </button>
            <button
              type="button"
              onClick={() => onOpen(cur.id)}
              className="ml-2 hidden items-center gap-2 rounded-full bg-ink py-2 pl-4 pr-2 text-[14px] font-medium text-ivory sm:inline-flex"
            >
              {cur.device?.locked ? "Take a peek" : "Open"}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory/15">
                <ArrowUpRight size={14} />
              </span>
            </button>
            </>
            )}
          </div>
        </div>
      </div>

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
    </section>
  );
}
