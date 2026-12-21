import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

/*
  Five in a Row on a 13 × 13 board of boxes.
  Take turns filling a box. First to line up five in a row —
  across, down or diagonally — wins. You play Sangria, the computer plays Cornflower.
*/

const N = 13;
const CELL = 28; // box size
const GUT = 4; // space between boxes
const PAD = 10;
const STEP = CELL + GUT;
const SIZE = PAD * 2 + STEP * N - GUT;
const DIRS: [number, number][] = [[0, 1], [1, 0], [1, 1], [1, -1]];

type Who = "you" | "cpu";
type Cell = Who | null;

const idx = (r: number, c: number) => r * N + c;
const inside = (r: number, c: number) => r >= 0 && r < N && c >= 0 && c < N;

/** the winning five through (r, c), if any */
function winLine(board: Cell[], r: number, c: number): [number, number][] | null {
  const who = board[idx(r, c)];
  if (!who) return null;
  for (const [dr, dc] of DIRS) {
    const line: [number, number][] = [[r, c]];
    for (const s of [1, -1]) {
      let rr = r + dr * s, cc = c + dc * s;
      while (inside(rr, cc) && board[idx(rr, cc)] === who) {
        line.push([rr, cc]);
        rr += dr * s;
        cc += dc * s;
      }
    }
    if (line.length >= 5) return line;
  }
  return null;
}

/** how strong a stone at (r, c) would be for `who`: longer lines with open ends score far higher */
function strength(board: Cell[], r: number, c: number, who: Who) {
  let total = 0;
  for (const [dr, dc] of DIRS) {
    let count = 1, open = 0;
    for (const s of [1, -1]) {
      let rr = r + dr * s, cc = c + dc * s;
      while (inside(rr, cc) && board[idx(rr, cc)] === who) {
        count++;
        rr += dr * s;
        cc += dc * s;
      }
      if (inside(rr, cc) && board[idx(rr, cc)] === null) open++;
    }
    if (count >= 5) total += 1_000_000;
    else if (count === 4) total += open === 2 ? 100_000 : open === 1 ? 12_000 : 0;
    else if (count === 3) total += open === 2 ? 5_000 : open === 1 ? 600 : 0;
    else if (count === 2) total += open === 2 ? 300 : open === 1 ? 40 : 0;
    else total += open === 2 ? 12 : open;
  }
  return total;
}

/** the computer: win if it can, block your threats, otherwise build its own lines near the action */
function cpuMove(board: Cell[]): number | null {
  const stones = board.some(Boolean);
  if (!stones) return idx(Math.floor(N / 2), Math.floor(N / 2));
  let best: number | null = null, bestScore = -1;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      if (board[idx(r, c)]) continue;
      // only look at points within two steps of an existing stone
      let near = false;
      for (let dr = -2; dr <= 2 && !near; dr++) for (let dc = -2; dc <= 2 && !near; dc++) if (inside(r + dr, c + dc) && board[idx(r + dr, c + dc)]) near = true;
      if (!near) continue;
      const attack = strength(board, r, c, "cpu");
      const defend = strength(board, r, c, "you");
      const score = attack * 1.1 + defend + Math.random() * 3; // a pinch of variety
      if (score > bestScore) [best, bestScore] = [idx(r, c), score];
    }
  return best;
}

export function FiveInRow() {
  const [board, setBoard] = useState<Cell[]>(() => Array(N * N).fill(null));
  const [turn, setTurn] = useState<Who>("you");
  const [win, setWin] = useState<{ who: Who; line: [number, number][] } | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [tally, setTally] = useState({ you: 0, cpu: 0 });

  const full = useMemo(() => board.every(Boolean), [board]);
  const over = !!win || full;

  const place = useCallback(
    (i: number, who: Who) => {
      if (board[i] || over) return;
      const next = board.slice();
      next[i] = who;
      setBoard(next);
      setLast(i);
      const line = winLine(next, Math.floor(i / N), i % N);
      if (line) {
        setWin({ who, line });
        setTally((t) => ({ ...t, [who]: t[who] + 1 }));
      } else setTurn(who === "you" ? "cpu" : "you");
    },
    [board, over],
  );

  useEffect(() => {
    if (turn !== "cpu" || over) return;
    const t = setTimeout(() => {
      const m = cpuMove(board);
      if (m !== null) place(m, "cpu");
    }, 450);
    return () => clearTimeout(t);
  }, [turn, board, over, place]);

  const reset = () => {
    setBoard(Array(N * N).fill(null));
    setTurn("you");
    setWin(null);
    setLast(null);
  };

  const result = win ? (win.who === "you" ? "Five in a row — you win! 🎉" : "The computer got five — rematch?") : full ? "Board's full — it's a draw!" : null;
  const colour = (w: Who) => (w === "you" ? "#930500" : "#95BBEA");

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label">Coffee break</p>
        <h2 className="display mt-3 text-[clamp(34px,4.4vw,68px)] font-bold">
          Get five in a row<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-[42ch] text-[17px] text-ink/70">
          Take turns filling a box. Line up five — across, down or diagonally — before the computer does, and block its lines as you go.
        </p>

        <div className="mt-8 flex items-stretch gap-3">
          {(["you", "cpu"] as Who[]).map((w) => (
            <div key={w} className={`flex min-w-[130px] flex-col rounded-[18px] border px-5 py-4 transition-colors ${turn === w && !over ? "border-ink bg-paper" : "border-line"}`}>
              <span className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colour(w) }} />
                {w === "you" ? "You" : "Computer"}
              </span>
              <motion.span key={tally[w]} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-[40px] font-semibold leading-none tracking-tight">
                {tally[w]}
              </motion.span>
              <span className="mt-1 text-[12px] text-mute">games won</span>
            </div>
          ))}
        </div>

        <p className="mt-5 h-6 font-mono text-[12px] uppercase tracking-[0.14em] text-mute" aria-live="polite">
          {result ?? (turn === "you" ? "Your turn — fill a box" : "Computer is thinking…")}
        </p>
        <button type="button" onClick={reset} className="group mt-4 inline-flex items-center gap-2 rounded-full bg-ink py-2 pl-5 pr-2 text-[15px] font-medium text-ivory">
          New game
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent transition-transform duration-500 group-hover:-rotate-180">
            <RotateCcw size={15} />
          </span>
        </button>
      </div>

      <div className="flex justify-center lg:col-span-7">
        <div className="relative w-full max-w-[480px] board-frame rounded-[14px] bg-paper p-3 md:p-5">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="text-ink block w-full touch-manipulation select-none" role="grid" aria-label="Five in a row board" onPointerLeave={() => setHover(null)}>
            {/* the boxes */}
            {board.map((cell, i) => {
              const r = Math.floor(i / N), c = i % N;
              const x = PAD + c * STEP, y = PAD + r * STEP;
              const canPlay = !cell && turn === "you" && !over;
              const winning = win?.line.some(([wr, wc]) => wr === r && wc === c);
              return (
                <g key={i}>
                  {/* empty box */}
                  <rect x={x} y={y} width={CELL} height={CELL} rx="6" fill={hover === i && canPlay ? "#930500" : "currentColor"} fillOpacity={hover === i && canPlay ? 0.22 : 0.05} />
                  {/* filled box */}
                  {cell && (
                    <motion.rect
                      x={x}
                      y={y}
                      width={CELL}
                      height={CELL}
                      rx="6"
                      fill={cell === "you" ? "#930500" : "#95BBEA"}
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={winning ? { scale: [1, 1.12, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
                      transition={winning ? { duration: 0.9, repeat: Infinity, delay: (win?.line.findIndex(([wr, wc]) => wr === r && wc === c) ?? 0) * 0.08 } : { type: "spring", stiffness: 420, damping: 20 }}
                      style={{ originX: `${x + CELL / 2}px`, originY: `${y + CELL / 2}px` }}
                    />
                  )}
                  {/* ring around the winning five */}
                  {winning && <rect x={x - 2} y={y - 2} width={CELL + 4} height={CELL + 4} rx="8" fill="none" stroke="currentColor" strokeWidth="2" />}
                  {/* the most recent move */}
                  {last === i && cell && !winning && <circle cx={x + CELL / 2} cy={y + CELL / 2} r="3.5" fill="#F4F5F7" />}
                  {canPlay && (
                    <rect
                      x={x - GUT / 2}
                      y={y - GUT / 2}
                      width={STEP}
                      height={STEP}
                      fill="transparent"
                      className="cursor-pointer"
                      onPointerEnter={() => setHover(i)}
                      onClick={() => {
                        setHover(null);
                        place(i, "you");
                      }}
                      role="gridcell"
                      aria-label={`Row ${r + 1}, column ${c + 1}`}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          <AnimatePresence>
            {over && (
              <motion.div className="mt-3 flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-[18px] bg-ink px-5 py-3.5 text-ivory" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                <p className="font-display text-[18px] font-semibold">{result}</p>
                <button type="button" onClick={reset} className="rounded-full bg-accent px-4 py-2 text-[14px] font-medium text-ivory">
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
