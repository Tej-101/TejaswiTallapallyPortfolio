import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/* Floral blobs that slowly bloom from one flower into the next (five petals, six,
   eight…) while turning gently. Every flower is drawn from the same number of points,
   so the petals flow between shapes instead of jumping. */

const N = 72;
function flower(petals: number, depth: number, round: number) {
  // r(θ) = base + depth·|cos(kθ/2)|^round  → rounded petals with soft notches between
  return Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    const r = 44 - depth + depth * Math.pow(Math.abs(Math.cos((petals * a) / 2)), round);
    return r;
  });
}
function toPath(pts: readonly (readonly [number, number])[]) {
  // Catmull-Rom → cubic Béziers for a smooth outline
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d + "Z";
}

const SHAPES = [
  flower(5, 16, 0.55),
  flower(6, 12, 0.8),
  flower(8, 10, 0.6),
  flower(4, 18, 0.45),
  flower(7, 13, 0.7),
];

function lerpShapes(t: number) {
  const n = SHAPES.length;
  const i = ((Math.floor(t) % n) + n) % n;
  const j = (i + 1) % n;
  const f = t - Math.floor(t);
  const e = f * f * (3 - 2 * f);
  const spin = t * 0.35; // the flower turns slowly as it blooms
  return toPath(
    SHAPES[i].map((r, k) => {
      const rr = r + (SHAPES[j][k] - r) * e;
      const a = (k / N) * Math.PI * 2 + spin;
      return [50 + rr * Math.cos(a), 50 + rr * Math.sin(a)] as const;
    }),
  );
}

type Props = {
  className?: string;
  color?: string;
  /** seconds per shape change */
  speed?: number;
  /** start somewhere else in the cycle */
  offset?: number;
  /** optional external progress (e.g. scroll) added to the cycle */
  progress?: import("framer-motion").MotionValue<number>;
  outlineOnly?: boolean;
};

export function MorphBlob({ className = "", color = "var(--color-cornflower)", speed = 6, offset = 0, progress, outlineOnly }: Props) {
  const reduce = useReducedMotion();
  const clock = useMotionValue(offset);
  useEffect(() => {
    if (reduce) return;
    const c = animate(clock, offset + SHAPES.length * 40, { duration: speed * SHAPES.length * 40, ease: "linear", repeat: Infinity });
    return () => c.stop();
  }, [reduce, clock, offset, speed]);
  const zero = useMotionValue(0);
  const d = useTransform([clock, progress ?? zero] as const, ([c, p]: number[]) => lerpShapes(c + p * 2));
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={`pointer-events-none ${className}`}>
      <motion.path
        d={d}
        fill={outlineOnly ? "none" : color}
        stroke={outlineOnly ? color : "none"}
        strokeWidth={outlineOnly ? 0.6 : 0}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A floral blob that drifts through a section: it rises slower than the page (parallax),
    and blooms into its next flower as you scroll past. */
export function DriftFlower({
  className = "",
  color,
  outlineOnly,
  offset = 0,
  drift = 140,
}: {
  className?: string;
  color?: string;
  outlineOnly?: boolean;
  offset?: number;
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  return (
    <motion.div ref={ref} aria-hidden className={`pointer-events-none absolute -z-10 ${className}`} style={reduce ? undefined : { y, rotate }}>
      <MorphBlob speed={9} offset={offset} color={color} outlineOnly={outlineOnly} progress={scrollYProgress} />
    </motion.div>
  );
}
