import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { DotsGame } from "./DotsGame";
import { FiveInRow } from "./FiveInRow";
import { WipeIn } from "./ScrollScene";

/** "Take a break" — two quick games against the computer, with a switch between them. */
const games = [
  { id: "dots", label: "Dots & Boxes" },
  { id: "five", label: "Five in a Row" },
] as const;

export function Games() {
  const [game, setGame] = useState<(typeof games)[number]["id"]>("dots");
  return (
    <section id="play" aria-label="Games" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div role="tablist" aria-label="Pick a game" className="mb-10 inline-flex rounded-full border border-line bg-paper p-1">
          {games.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={game === g.id}
              onClick={() => setGame(g.id)}
              className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${game === g.id ? "text-ivory" : "text-ink/70 hover:text-ink"}`}
            >
              {game === g.id && <motion.span layoutId="game-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{g.label}</span>
            </button>
          ))}
        </div>
        <WipeIn>
        <AnimatePresence mode="wait">
          <motion.div key={game} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            {game === "dots" ? <DotsGame /> : <FiveInRow />}
          </motion.div>
        </AnimatePresence>
        </WipeIn>
      </div>
    </section>
  );
}
