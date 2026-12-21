import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type { Chapter } from "../data/content";
import { Visual } from "./Artwork";
import { FoldCorner } from "./Doodles";

export type PhotoLayout = { left: number; top: number; width: number; z: number; ratio: string; rot: number; depth: number };
type State = "idle" | "selected" | "dimmed";

/** The physical "photograph" — shared between the hero and the story panel via layoutId. */
export function PhotoFrame({ chapter, ratio, large = false, fold = false }: { chapter: Chapter; ratio: string; large?: boolean; fold?: boolean }) {
  return (
    <div className="lift relative w-full [container-type:inline-size]">
      <div className={`relative bg-frame ${fold ? "fold" : ""} ${large ? "p-3 pb-16 md:p-4 md:pb-20" : "p-[6%] pb-[24%]"}`} style={fold && large ? { ["--f" as string]: "34px" } : undefined}>
        <Visual visual={chapter.visual} className="w-full" style={{ aspectRatio: ratio }} />
        <p
          className={`absolute inset-x-[6%] truncate text-center font-display font-semibold tracking-[-0.01em] text-ink ${large ? "bottom-4 text-[19px] md:bottom-6" : "bottom-[6%]"}`}
          style={large ? undefined : { fontSize: "clamp(9px, 10cqw, 18px)" }}
        >
          {chapter.caption}
        </p>
      </div>
      {fold && <FoldCorner size={large ? 34 : 22} />}
    </div>
  );
}

export function FloatingPhoto({
  chapter,
  layout,
  index,
  state,
  mx,
  my,
  scrollY,
  heroRef,
  mobile,
  onOpen,
  pinned = false,
}: {
  chapter: Chapter;
  layout: PhotoLayout;
  index: number;
  state: State;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scrollY: MotionValue<number>;
  heroRef: RefObject<HTMLElement | null>;
  mobile: boolean;
  onOpen: () => void;
  pinned?: boolean;
}) {
  const reduce = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const shuffleDelay = 0.55 + index * 0.13;
  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), (shuffleDelay + 1.5) * 1000);
    return () => clearTimeout(t);
  }, [shuffleDelay]);

  // Intro: every card starts in one stacked deck on the right, then deals out to its spot.
  const deck = useMemo(() => {
    if (typeof window === "undefined") return { x: 0, y: 0 };
    const deckLeft = mobile ? 6 : 4; // deck starts top-left, cards deal out down to the bottom-right
    const deckTop = mobile ? 12 : 10;
    const h = Math.max(window.innerHeight, 640);
    return {
      x: ((deckLeft - (layout.left - layout.width / 2)) / 100) * window.innerWidth,
      y: ((deckTop - layout.top) / 100) * h,
    };
  }, [mobile, layout.left, layout.top]);
  const deckRot = (index % 2 ? 1 : -1) * (3 + index * 1.5) - layout.rot;

  // Magnetic pull toward the cursor (mouse only), plus a little scroll parallax.
  const anchor = useRef<HTMLDivElement>(null);
  const pull = (axis: "x" | "y") => ([cx, cy]: number[]) => {
    const el = anchor.current;
    const hero = heroRef.current;
    if (reduce || !el || !hero || cx < -999) return 0;
    const r = hero.getBoundingClientRect();
    const ex = r.left + el.offsetLeft + el.offsetWidth / 2;
    const ey = r.top + el.offsetTop + el.offsetHeight / 2;
    const dx = cx - ex;
    const dy = cy - ey;
    const d = Math.hypot(dx, dy);
    const radius = Math.max(el.offsetWidth * 1.6, 240);
    if (d > radius) return 0;
    const k = Math.pow(1 - d / radius, 1.4) * 0.1; // gentle: they hang on a string
    return (axis === "x" ? dx : dy) * k;
  };
  const spring = { stiffness: 120, damping: 14, mass: 0.6 };
  const magX = useSpring(useTransform([mx, my] as MotionValue<number>[], pull("x")), spring);
  const magY = useSpring(useTransform([mx, my] as MotionValue<number>[], pull("y")), spring);
  const px = magX;
  const py = useTransform([magY, scrollY] as MotionValue<number>[], ([m, s]: number[]) => (reduce ? 0 : m - s * (layout.depth / 60)));
  const tilt = useTransform(magX, (v) => v * 0.12);
  const lift = useTransform([magX, magY] as MotionValue<number>[], ([a, b]: number[]) => 1 + Math.min(Math.hypot(a, b) / 400, 0.06));

  // when another photo is open, drift away from the centre and fade back
  const cx = layout.left + layout.width / 2 - 50;
  const cy = layout.top - 40;
  const dim = state === "dimmed";
  const duration = 6 + (index % 4) * 1.4;
  const fold = index % 2 === 1;

  return (
    <motion.div
      className="absolute"
      style={{
        left: `calc(${layout.left}% - min(${layout.width}vw, ${(layout.width * 1.4).toFixed(1)}svh) / 2)`,
        top: `${layout.top}%`,
        width: `min(${layout.width}vw, ${(layout.width * 1.4).toFixed(1)}svh)`,
        zIndex: layout.z,
      }}
      ref={anchor}
      data-card={chapter.id}
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: deck.x, y: deck.y + 40, rotate: deckRot, scale: 0.92 }}
      animate={
        !introDone && !reduce
          ? { opacity: [0, 1, 1], x: [deck.x, deck.x, 0], y: [deck.y + 40, deck.y, 0], rotate: [deckRot, deckRot, 0], scale: [0.92, 1, 1] }
          : {
              opacity: dim ? 0.12 : 1,
              scale: dim ? 0.86 : 1,
              x: dim ? Math.sign(cx) * 60 : 0,
              y: dim ? Math.sign(cy || 1) * 40 : 0,
              rotate: 0,
              filter: dim ? "blur(4px)" : "blur(0px)",
            }
      }
      transition={
        !introDone && !reduce
          ? { duration: 1.5, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1], delay: index * 0.06 + (shuffleDelay - index * 0.06) * 0.5 }
          : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
      }
    >
      <motion.div style={{ x: px, y: py, rotate: tilt, scale: lift }}>
        <motion.div
          style={{ rotate: layout.rot, transformOrigin: "50% 0%" }}
          animate={reduce ? undefined : { rotate: [layout.rot, -layout.rot * 0.6, layout.rot] }}
          transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: -index }}
        >
          {pinned && state !== "selected" && (
            <span aria-hidden className="pin absolute left-1/2 top-[-5px] z-10 -translate-x-1/2" style={{ background: index % 2 ? "var(--color-cornflower)" : "var(--color-accent)" }} />
          )}
          {state === "selected" ? (
            <div className="invisible">
              <PhotoFrame chapter={chapter} ratio={layout.ratio} fold={fold} />
            </div>
          ) : (
            <motion.button
              type="button"
              layoutId={`photo-${chapter.id}`}
              onClick={onOpen}
              data-cursor="Open"
              aria-label={`Open: ${chapter.title}`}
              className="group relative block w-full text-left"
              whileHover={{ scale: 1.06, rotate: -layout.rot * 0.8, transition: { type: "spring", stiffness: 260, damping: 18 } }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
            >
              <PhotoFrame chapter={chapter} ratio={layout.ratio} fold={fold} />
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
