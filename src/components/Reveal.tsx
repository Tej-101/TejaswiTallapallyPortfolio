import { motion } from "framer-motion";
import type { ElementType } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Splits text into words that rise out of a mask, staggered. */
export function RevealText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 0.06,
  inView = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
}) {
  const lines = text.split("\n");
  let w = 0;
  // The trigger sits on an unclipped wrapper — the words themselves start hidden
  // inside overflow masks, so they can't be observed directly.
  const trigger = inView
    ? { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-8% 0px" } }
    : { initial: "hidden", animate: "show" };
  return (
    <Tag className={className} aria-label={text.replace(/\n/g, " ")}>
      <motion.span className="block" aria-hidden="true" {...trigger}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi, arr) => {
              const i = w++;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-top">
                  <motion.span
                    className="inline-block"
                    variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease, delay: delay + i * stagger } } }}
                  >
                    {word}
                    {wi < arr.length - 1 ? " " : ""}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
