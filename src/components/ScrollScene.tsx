import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Wipes its content open (clip-path) and lifts it into place, tied to scroll. */
export function WipeIn({ children, className = "", from = "bottom" }: { children: ReactNode; className?: string; from?: "bottom" | "left" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.4 });
  const clip = useTransform(p, (v) =>
    from === "left" ? `inset(0% ${(1 - v) * 100}% 0% 0% round 10px)` : `inset(${(1 - v) * 35}% ${(1 - v) * 6}% 0% ${(1 - v) * 6}% round 10px)`,
  );
  const y = useTransform(p, [0, 1], [70, 0]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { clipPath: clip, y }}>
      {children}
    </motion.div>
  );
}

/** Picks something up off the desk: it starts lying back (tilted away) and stands up as you scroll. */
export function PickUp({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "start 35%"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.5 });
  const rotateX = useTransform(p, [0, 1], [52, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const y = useTransform(p, [0, 1], [90, 0]);
  const rotateZ = useTransform(p, [0, 1], [-4, 0]);
  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={reduce ? undefined : { rotateX, scale, y, rotateZ, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}
