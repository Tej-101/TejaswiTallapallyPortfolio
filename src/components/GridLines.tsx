import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* The board's column lines, behind the whole page (not just the hero), so every
   section sits on the same lined board. Fixed to the screen, drawn in once on load.
   They stay full strength on the hero board and fade to half everywhere after it,
   so they never crowd cards or paragraphs. */

export function GridLines() {
  const reduce = useReducedMotion();
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      const mid = window.innerHeight * 0.5;
      const hero = document.querySelector("#home")?.getBoundingClientRect();
      setQuiet(!hero || hero.bottom <= mid);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const line = (left: string, i: number, cls: string) => (
    <motion.span
      key={left + cls}
      className={`absolute top-0 h-full w-px origin-top bg-ink/[0.09] ${cls}`}
      style={{ left }}
      initial={reduce ? false : { scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.12 }}
    />
  );
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-700 ease-out"
      style={{ opacity: quiet ? 0.45 : 1 }}
    >
      {["25%", "50%", "75%"].map((l, i) => line(l, i, "hidden md:block"))}
      {["33.333%", "66.666%"].map((l, i) => line(l, i, "md:hidden"))}
    </div>
  );
}
