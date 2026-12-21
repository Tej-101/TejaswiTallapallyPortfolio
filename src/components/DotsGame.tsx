import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

/*
  Dots & Boxes on a 5 × 5 grid of dots (4 × 4 boxes).
  Take turns drawing a line between two neighbouring dots. Close the fourth side of a box
  to claim it and draw again. Most boxes wins. You play Sangria, the computer plays Cornflower.
*/

const N = 5; // dots per side
const B = N - 1; // boxes per side
const GAP = 64; // svg units between dots
const PAD = 22;
const SIZE = PAD * 2 + GAP * B;

type Who = "you" | "cpu";
// lines are keyed "h-r-c" (from dot r,c to r,c+1) or "v-r-c" (from dot r,c to r+1,c)
type Lines = Record<string, Who>;

const ALL_LINES: string[] = [];
for (let r = 0; r < N; r++) for (let c = 0; c < B; c++) ALL_LINES.push(`h-${r}-${c}`);
for (let r = 0; r < B; r++) for (let c = 0; c < N; c++) ALL_LINES.push(`v-${r}-${c}`);

const sides = (r: number, c: number) => [`h-${r}-${c}`, `h-${r + 1}-${c}`, `v-${r}-${c}`, `v-${r}-${c + 1}`];

/** the boxes a line borders */
function boxesOf(key: string): [number, number][] {
  const [t, rs, cs] = key.split("-");
  const r = +rs, c = +cs;
  const out: [number, number][] = [];
  if (t === "h") {
    if (r > 0) out.push([r - 1, c]);
    if (r < B) out.push([r, c]);
  } else {
    if (c > 0) out.push([r, c - 1]);
    if (c < B) out.push([r, c]);
  }
  return out;
}

const drawnCount = (lines: Lines, r: number, c: number) => sides(r, c).filter((k) => lines[k]).length;

/** how many boxes this line would close */
function closes(lines: Lines, key: string) {
  return boxesOf(key).filter(([r, c]) => drawnCount(lines, r, c) === 3).length;
}
/** would this line hand the opponent a box (make a third side)? */
function gives(lines: Lines, key: string) {
  return boxesOf(key).filter(([r, c]) => drawnCount(lines, r, c) === 2).length;
}

/** how many boxes the opponent could then chain-capture after this move (greedy simulation) */
function chainAfter(lines: Lines, key: string) {
  const sim: Lines = { ...lines, [key]: "cpu" };
  let taken = 0;
  for (;;) {
    const grab = ALL_LINES.find((k) => !sim[k] && closes(sim, k) > 0);
    if (!grab) break;
    taken += closes(sim, grab);
    sim[grab] = "you";
  }
  return taken;
}

/** a friendly but sensible computer: take boxes, avoid giving them away, sacrifice the smallest chain */
function cpuMove(lines: Lines): string | null {
  const open = ALL_LINES.filter((k) => !lines[k]);
  if (!open.length) return null;
  const take = open.filter((k) => closes(lines, k) > 0);
  if (take.length) return take[Math.floor(Math.random() * take.length)];
  const safe = open.filter((k) => gives(lines, k) === 0);
  if (safe.length) return safe[Math.floor(Math.random() * safe.length)];
  let best = open[0], bestCost = Infinity;
  for (const k of open) {
    const cost = chainAfter(lines, k);
    if (cost < bestCost) [best, bestCost] = [k, cost];
  }
  return best;
}

export function DotsGame() {
  const [lines, setLines] = useState<Lines>({});
  const [boxes, setBoxes] = useState<Record<string, Who>>({});
  const [turn, setTurn] = useState<Who>("you");
  const [hover, setHover] = useState<string | null>(null);

  const score = useMemo(() => {
    const v = Object.values(boxes);
    return { you: v.filter((w) => w === "you").length, cpu: v.filter((w) => w === "cpu").length };
  }, [boxes]);
  const over = score.you + score.cpu === B * B;

  const play = useCallback(
    (key: string, who: Who) => {
      if (lines[key]) return;
      const next = { ...lines, [key]: who };
      const won: Record<string, Who> = {};
      for (const [r, c] of boxesOf(key)) if (drawnCount(next, r, c) === 4) won[`${r}-${c}`] = who;
      setLines(next);
      if (Object.keys(won).length) setBoxes((b) => ({ ...b, ...won }));
      else setTurn(who === "you" ? "cpu" : "you"); // closing a box earns another turn
    },
    [lines],
  );

  // the computer takes its turn after a short "thinking" pause
  useEffect(() => {
    if (turn !== "cpu" || over) return;
    const t = setTimeout(() => {
      const k = cpuMove(lines);
      if (k) play(k, "cpu");
    }, 520);
    return () => clearTimeout(t);
  }, [turn, lines, over, play]);

  const reset = () => {
    setLines({});
    setBoxes({});
    setTurn("you");
  };

  const result = !over ? null : score.you > score.cpu ? "You win! 🎉" : score.you < score.cpu ? "The computer wins — rematch?" : "It's a tie!";

  const pos = (r: number, c: number) => ({ x: PAD + c * GAP, y: PAD + r * GAP });
  const lineCoords = (key: string) => {
    const [t, rs, cs] = key.split("-");
    const a = pos(+rs, +cs);
    const b = t === "h" ? pos(+rs, +cs + 1) : pos(+rs + 1, +cs);
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  };
  const colour = (w: Who) => (w === "you" ? "#930500" : "#95BBEA");

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label">Coffee break</p>
        <h2 className="display mt-3 text-[clamp(34px,4.4vw,68px)] font-bold">
          Play a round of dots<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-[42ch] text-[17px] text-ink/70">
          The pen-and-paper classic. Take turns joining two dots. Close the fourth side of a box to claim it — and go again. Most boxes wins.
        </p>

        {/* scoreboard */}
        <div className="mt-8 flex items-stretch gap-3">
          {(["you", "cpu"] as Who[]).map((w) => (
            <div
              key={w}
              className={`flex min-w-[130px] flex-col rounded-[18px] border px-5 py-4 transition-colors ${turn === w && !over ? "border-ink bg-paper" : "border-line bg-transparent"}`}
            >
              <span className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colour(w) }} />
                {w === "you" ? "You" : "Computer"}
              </span>
              <motion.span key={score[w]} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-[40px] font-semibold leading-none tracking-tight">
                {score[w]}
              </motion.span>
            </div>
          ))}
        </div>

        <p className="mt-5 h-6 font-mono text-[12px] uppercase tracking-[0.14em] text-mute" aria-live="polite">
          {over ? result : turn === "you" ? "Your turn — pick a line" : "Computer is thinking…"}
        </p>
        <button
          type="button"
          onClick={reset}
          className="group mt-4 inline-flex items-center gap-2 rounded-full bg-ink py-2 pl-5 pr-2 text-[15px] font-medium text-ivory"
        >
          New game
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent transition-transform duration-500 group-hover:-rotate-180">
            <RotateCcw size={15} />
          </span>
        </button>
      </div>

      {/* the board */}
      <div className="flex justify-center lg:col-span-7">
        <div className="relative w-full max-w-[460px] board-frame rounded-[14px] bg-paper p-3 md:p-5">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="text-ink block w-full touch-manipulation select-none" role="group" aria-label="Dots and boxes board">
            {/* claimed boxes */}
            {Object.entries(boxes).map(([k, w]) => {
              const [r, c] = k.split("-").map(Number);
              const p = pos(r, c);
              return (
                <motion.g key={k} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ originX: `${p.x + GAP / 2}px`, originY: `${p.y + GAP / 2}px` }}>
                  <rect x={p.x + 5} y={p.y + 5} width={GAP - 10} height={GAP - 10} rx="9" fill={w === "you" ? "#930500" : "#95BBEA"} opacity={0.16} />
                  <text x={p.x + GAP / 2} y={p.y + GAP / 2 + 7} textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="20" fill={colour(w)}>
                    {w === "you" ? "Y" : "C"}
                  </text>
                </motion.g>
              );
            })}

            {/* lines: drawn, hover preview, and wide invisible hit areas */}
            {ALL_LINES.map((k) => {
              const L = lineCoords(k);
              const w = lines[k];
              const canPlay = !w && turn === "you" && !over;
              return (
                <g key={k}>
                  {w ? (
                    <motion.line {...L} stroke={colour(w)} strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25 }} />
                  ) : (
                    <line {...L} stroke={hover === k && canPlay ? "#930500" : "currentColor"} strokeOpacity={hover === k && canPlay ? 0.45 : 0.07} strokeWidth="6" strokeLinecap="round" />
                  )}
                  {canPlay && (
                    <line
                      {...L}
                      stroke="transparent"
                      strokeWidth="22"
                      className="cursor-pointer"
                      onPointerEnter={() => setHover(k)}
                      onPointerLeave={() => setHover((h) => (h === k ? null : h))}
                      onClick={() => {
                        setHover(null);
                        play(k, "you");
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Draw line ${k}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          play(k, "you");
                        }
                      }}
                    />
                  )}
                </g>
              );
            })}

            {/* the 5 × 5 dots */}
            {Array.from({ length: N * N }).map((_, i) => {
              const p = pos(Math.floor(i / N), i % N);
              return <circle key={i} cx={p.x} cy={p.y} r="6" fill="currentColor" />;
            })}
          </svg>

          <AnimatePresence>
            {over && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-[28px] bg-ivory/85 text-center backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="display text-[clamp(28px,3vw,40px)] font-bold">{result}</p>
                <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
                  {score.you} – {score.cpu}
                </p>
                <button type="button" onClick={reset} className="mt-5 rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-ivory">
                  Play again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
