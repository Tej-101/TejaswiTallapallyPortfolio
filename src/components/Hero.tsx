import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpLeft } from "lucide-react";
import { pop } from "../lib/desk";
import { chapters, garland, heroLayout, site, stringY } from "../data/content";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { CircleText } from "./Doodles";
import { FloatingPhoto } from "./FloatingPhoto";
import { Magnetic } from "./Magnetic";
import { MorphBlob } from "./MorphBlob";

const ease = [0.16, 1, 0.3, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Letters that rise one after another (screen readers get the whole phrase once). */
function Chars({ text, delay = 0, stagger = 0.035, tail }: { text: string; delay?: number; stagger?: number; tail?: React.ReactNode }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let n = 0;
  return (
    <span aria-hidden className="block">
      {words.map((w, wi) => (
        <span key={wi} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
          {[...w].map((ch, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                className="inline-block"
                initial={reduce ? false : { y: "110%", rotate: 8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.9, ease, delay: delay + i * stagger }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi === words.length - 1 && tail}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export function Hero({ openId, onOpen }: { openId: string | null; onOpen: (id: string) => void }) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const heroRef = useRef<HTMLElement>(null);
  // raw cursor position for the magnetic cards (off-screen when the cursor leaves)
  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const { scrollY } = useScroll();
  // scroll-out: the type lifts and fades faster than the board, shapes drift slower
  const { scrollYProgress: out } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const typeY = useTransform(out, [0, 1], ["0%", "-38%"]);
  const typeO = useTransform(out, [0, 0.6], [1, 0]);
  const blobY = useTransform(out, [0, 1], ["0%", "30%"]);
  const blobY2 = useTransform(out, [0, 1], ["0%", "-20%"]);
  const tablet = useMediaQuery("(min-width: 768px) and (max-width: 1100px)");
  const G = mobile ? garland.mobile : garland.desktop;
  const spots = G.rows.flatMap((row, r) => row.map((id, j) => ({ id, cx: G.centres[r][j], top: stringY(G.strings[r], G.centres[r][j]) - 1.5 })));

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-label="About me — open a photo to learn more"
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
      ref={heroRef}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onPointerLeave={() => {
        mx.set(-9999);
        my.set(-9999);
      }}
    >
      {/* slow morphing shapes behind the board (parallax layers) */}
      <motion.div aria-hidden className="pointer-events-none absolute -left-[12vw] top-[8%] w-[42vw] max-w-[620px] opacity-[0.22]" style={{ y: blobY }}>
        <MorphBlob speed={7} />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none absolute -right-[8vw] bottom-[-14%] w-[36vw] max-w-[540px] opacity-[0.55]" style={{ y: blobY2 }}>
        <MorphBlob speed={9} offset={2.4} color="var(--color-accent)" outlineOnly progress={out} />
      </motion.div>

      {/* the string the polaroids hang on */}
      <motion.svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full text-ink"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {G.strings.map((g, si) => (
          <path
            key={si}
            d={Array.from({ length: 61 }, (_, j) => -5 + j * (110 / 60)).map((x, j) => `${j ? "L" : "M"}${x.toFixed(2)} ${stringY(g, x).toFixed(2)}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        ))}
      </motion.svg>

      {/* "currently on my desk" sticky note */}
      <motion.div
        className="sticky-note pointer-events-none absolute right-[7%] top-[52%] z-[6] hidden w-[200px] rounded-[3px] px-4 pb-4 pt-5 md:block"
        style={{ ["--note" as string]: "var(--color-cornflower)", rotate: "3deg" }}
        initial={{ opacity: 0, y: -30, rotate: 12 }}
        animate={{ opacity: 1, y: 0, rotate: 3 }}
        transition={{ type: "spring", stiffness: 160, damping: 14, delay: 1.2 }}
      >
        <span aria-hidden className="pin absolute left-1/2 top-[-5px] -translate-x-1/2" style={{ background: "var(--color-accent)" }} />
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1F2429]/70">Currently on my desk</p>
        <ul className="mt-2 space-y-1 font-display text-[15px] font-semibold leading-snug text-[#1F2429]">
          {site.currently.map((c) => (
            <li key={c}>— {c}</li>
          ))}
        </ul>
      </motion.div>

      {/* Floating photographs */}
      <div className="absolute inset-0" role="list" aria-label="Get to know me — open a photo">
        {chapters.map((c, i) => {
          const L = heroLayout[c.id];
          const spot = spots.find((s) => s.id === c.id)!;
          const width = tablet ? 14.5 : G.width;
          const left = spot.cx;
          const top = spot.top;
          const z = 3;
          return (
            <div role="listitem" key={c.id}>
              <FloatingPhoto
                chapter={c}
                index={i}
                layout={{ left, top, width, z: z === 3 ? 12 : 2, ratio: L.ratio, rot: L.rot, depth: 0 }}
                state={openId === null ? "idle" : openId === c.id ? "selected" : "dimmed"}
                mx={mx}
                my={my}
                heroRef={heroRef}
                mobile={mobile}
                scrollY={scrollY}
                onOpen={() => {
                  pop();
                  onOpen(c.id);
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Typography */}
      <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] px-5 pb-7 md:px-8 md:pb-9" style={{ y: typeY, opacity: typeO }}>

        <motion.p
          className="label mb-3 max-[380px]:hidden md:mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          Pinned to my board
        </motion.p>
        <h1 aria-label="Hi, I'm Tejaswi." className="display text-[11vw] font-extrabold md:text-[min(4.6vw,7.6svh)]">
          <Chars
            text="Hi, I’m Tejaswi"
            delay={0.15}
            tail={
              <motion.span
                className="inline-block origin-bottom text-accent"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 14, delay: 0.85 }}
              >
                .
              </motion.span>
            }
          />
        </h1>
        <h2 className="display mt-3 text-[clamp(19px,min(2.2vw,4svh),34px)] font-semibold !leading-[1.05] !tracking-[-0.01em] md:mt-4">
          <Line delay={0.35}>UX designer who ships the front&nbsp;end.</Line>
        </h2>
        <motion.p
          className="mt-3 max-w-[46ch] text-[15px] text-mute md:mt-4 md:text-[17px]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
        >
          {site.intro}
        </motion.p>
        <motion.div
          className="pointer-events-auto mt-5 flex flex-wrap items-center gap-3 md:mt-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.75 }}
        >
          <Magnetic strength={0.3}>
            <a href="resume.pdf" target="_blank" rel="noreferrer" className="group relative inline-flex items-center overflow-hidden rounded-full border border-ink/25 px-5 py-2.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink hover:text-ivory">
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-ink transition-transform duration-300 ease-out group-hover:scale-y-100" />
              <span className="relative">Resume</span> <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </Magnetic>
          <span className="flex items-center gap-2 text-[14px] text-mute">
            <span className="h-2 w-2 rounded-full bg-cornflower ring-2 ring-cornflower/30" /> Open to roles
          </span>
        </motion.div>
        <div>
          <motion.div
            className="absolute bottom-9 right-8 hidden flex-col items-end gap-1 md:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <CircleText text="PICK A PHOTO · SAY HELLO · " className="sticker relative h-[112px] w-[112px] rotate-[-8deg] rounded-full text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ivory">
                <ArrowUpLeft size={18} />
              </span>
            </CircleText>
            <span className="label mt-2 flex items-center gap-1.5">
              <ArrowDown size={13} /> or scroll to explore
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
