import { motion } from "framer-motion";
import { useEffect, useState, type RefObject } from "react";

/** Cards are threaded left → right in this order. */
const ORDER = ["hello", "think", "education", "background", "experience", "writing"];

type Pt = { x: number; y: number };

/** Catmull-Rom → smooth cubic path through points */
function smooth(p: Pt[]) {
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] ?? p2;
    d += ` C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return d;
}

/** A flowing dashed line that threads through the floating cards' resting spots. */
export function FlowLine({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  const [d, setD] = useState("");

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const build = () => {
      const pts = ORDER.map((id) => hero.querySelector<HTMLElement>(`[data-card="${id}"]`))
        .filter((el): el is HTMLElement => !!el && el.offsetWidth > 0)
        .map((el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 }));
      if (pts.length < 2) return setD("");
      const first = pts[0];
      const last = pts[pts.length - 1];
      const lead = { x: Math.max(8, first.x - 70), y: Math.max(8, first.y - 90) };
      const tail = { x: Math.min(hero.offsetWidth - 8, last.x + 110), y: Math.min(hero.offsetHeight - 8, last.y + 150) };
      setD(smooth([lead, ...pts, tail]));
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(hero);
    return () => ro.disconnect();
  }, [heroRef]);

  if (!d) return null;
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full md:block">
      <motion.path
        d={d}
        fill="none"
        stroke="#930500"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 2.2, ease: "easeInOut", delay: 1.6 }}
      />
    </svg>
  );
}
