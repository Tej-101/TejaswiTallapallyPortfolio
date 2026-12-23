import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { holdScroll, releaseScroll } from "../lib/scroll";

/* Opening card: "Welcome to my desk." — shown on every load, then the desk slides into view.
   Click, tap or press any key to skip. */

export function Welcome() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setShow(false), reduce ? 900 : 2600);
    const skip = () => setShow(false);
    window.addEventListener("keydown", skip);
    document.documentElement.style.overflow = "hidden";
    holdScroll();
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", skip);
      document.documentElement.style.overflow = "";
      releaseScroll();
    };
  }, [show, reduce]);

  const words = ["Welcome", "to", "my", "desk."];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="welcome"
          role="dialog"
          aria-label="Welcome to my desk"
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-ivory px-6 text-center"
          exit={reduce ? { opacity: 0 } : { y: "-100%" }}
          transition={{ duration: reduce ? 0.3 : 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* a desk lamp switching on */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(45% 40% at 50% 38%, rgb(255 214 150 / .35), transparent 70%)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.7, 1] }}
            transition={{ duration: 0.9, times: [0, 0.3, 0.45, 1] }}
          />

          <motion.p
            className="label relative"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Tejaswi Tallapally
          </motion.p>

          <h1 className="display relative mt-4 flex flex-wrap justify-center gap-x-[0.25em] text-[clamp(44px,8vw,132px)] font-bold">
            {words.map((w, i) => (
              <span key={w} className="overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`inline-block ${w === "desk." ? "text-accent" : ""}`}
                  initial={reduce ? { opacity: 0 } : { y: "110%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.09 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="relative mt-4 text-[17px] text-mute md:text-[20px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            Mind the coffee — it&rsquo;s still warm.
          </motion.p>

          {/* the desk objects pop in */}
          <div aria-hidden className="relative mt-10 flex items-end gap-5 md:gap-7">
            {[
              // polaroid
              <svg key="p" viewBox="0 0 30 36" className="h-9 w-8 -rotate-6"><rect x="1" y="1" width="28" height="34" fill="#f4f5f7" stroke="#1f2429" strokeWidth="1.5" /><rect x="4" y="4" width="22" height="20" fill="#95bbea" /></svg>,
              // tulip
              <svg key="t" viewBox="0 0 24 32" className="h-10 w-8" shapeRendering="crispEdges"><g fill="#930500"><rect x="7" y="2" width="2" height="2" /><rect x="11" y="2" width="2" height="2" /><rect x="15" y="2" width="2" height="2" /><rect x="7" y="4" width="10" height="6" /><rect x="9" y="10" width="6" height="2" /></g><rect x="11" y="12" width="2" height="10" fill="#1f2429" /><rect x="5" y="22" width="14" height="2" fill="#1f2429" /><rect x="6" y="24" width="12" height="7" fill="#95bbea" stroke="#1f2429" strokeWidth=".8" /></svg>,
              // tape
              <svg key="c" viewBox="0 0 40 26" className="h-8 w-12"><rect x="1" y="1" width="38" height="24" rx="3" fill="#1f2429" /><rect x="4" y="4" width="32" height="7" rx="1" fill="#95bbea" /><circle cx="13" cy="16" r="3.5" fill="#f4f5f7" /><circle cx="27" cy="16" r="3.5" fill="#f4f5f7" /></svg>,
              // coffee
              <svg key="k" viewBox="0 0 24 32" className="h-10 w-8"><path d="M7 7c-2-2 2-4 0-6M13 7c-2-2 2-4 0-6" stroke="#5f6670" strokeWidth="1.2" fill="none" /><rect x="3" y="9" width="18" height="3" rx="1" fill="#f4f5f7" stroke="#1f2429" strokeWidth="1.2" /><path d="M4.5 12 L7 31 H17 L19.5 12 Z" fill="#f4f5f7" stroke="#1f2429" strokeWidth="1.2" /><rect x="6" y="17" width="12" height="5" fill="#930500" /></svg>,
            ].map((el, i) => (
              <motion.span
                key={i}
                className="block"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 16, delay: 1 + i * 0.1 }}
              >
                {el}
              </motion.span>
            ))}
          </div>
          <div aria-hidden className="relative mt-2 h-[3px] w-[220px] rounded-full bg-ink/80" />

          <motion.p
            className="absolute bottom-8 font-mono text-[11px] uppercase tracking-[0.14em] text-mute"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            Tap anywhere to come in
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
