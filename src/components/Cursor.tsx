import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

/**
 * Custom cursor (mouse devices only). Any element with data-cursor="Label"
 * grows the ring and shows that label; links and buttons grow it slightly.
 */
export function Cursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 400, damping: 34, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 400, damping: 34, mass: 0.5 });
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const enabled = fine && !reduce;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor || null);
      setHover(!!t?.closest("a,button,[role=button]"));
    };
    const d = () => {
      setDown(true);
      setTimeout(() => setLabel(null), 60);
    };
    const u = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 84 : hover ? 44 : 14;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full border-solid border-white"
      // invert against whatever is underneath, so it shows on light and dark backgrounds
      style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", mixBlendMode: label ? "normal" : "difference" }}
      animate={{
        width: size,
        height: size,
        backgroundColor: label ? "#930500" : hover ? "rgba(255,255,255,0)" : "#ffffff",
        borderWidth: hover && !label ? 1.5 : 0,
        scale: down ? 0.85 : 1,
      }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    >
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ivory"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
