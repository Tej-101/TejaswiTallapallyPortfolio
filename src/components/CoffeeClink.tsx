import { motion } from "framer-motion";

/**
 * Mini art for the contact card: two take-away coffee cups, drawn like a quick
 * pencil sketch, slide toward each other and clink while steam curls up.
 */
const LINE = "#E4E6E9";
const ACCENT = "#930500";
const KRAFT = "#95BBEA";

const sketch = { fill: "none", stroke: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** A take-away cup centred on x = 0, base at y = 0. Lines are doubled and slightly off, like a sketch. */
function Cup({ sleeve, pattern, mirror = false }: { sleeve: string; pattern: "stripes" | "waves"; mirror?: boolean }) {
  return (
    <g transform={mirror ? "scale(-1 1)" : undefined} filter="url(#pencil)">
      {/* cup body (tapered) */}
      <path d="M-22 -2 L-28 -78 L28 -78 L22 -2 Z" fill="#22272D" />
      <path {...sketch} strokeWidth="2.4" d="M-22 -2 L-28 -78 L28 -78 L22 -2 Z" />
      <path {...sketch} strokeWidth="1" opacity=".55" d="M-20.5 -1 L-27 -76 M27.5 -77 L21 0 M-21 -1.5 H21.5" />

      {/* sleeve — each cup gets its own pattern */}
      <path d="M-25.4 -30 L-26.9 -56 L26.9 -56 L25.4 -30 Z" fill={sleeve} opacity=".92" />
      <path {...sketch} strokeWidth="2" d="M-25.4 -30 L-26.9 -56 L26.9 -56 L25.4 -30 Z" />
      {pattern === "stripes" ? (
        [-16, -6, 4, 14].map((x) => <path key={x} {...sketch} strokeWidth="1.4" opacity=".75" d={`M${x} -33 l3 -20`} />)
      ) : (
        <>
          <path {...sketch} strokeWidth="1.5" opacity=".8" d="M-24 -43c4-4 8 4 12 0s8 4 12 0 8 4 12 0 8 4 12 0" />
          {[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={-50} r="1.3" fill={LINE} opacity=".8" />)}
          {[-7, 7].map((x) => <circle key={x} cx={x} cy={-36} r="1.3" fill={LINE} opacity=".8" />)}
        </>
      )}
      {/* rim bands on the cup */}
      <path {...sketch} strokeWidth="1" opacity=".45" d="M-27.6 -66 H27.6 M-23.2 -12 H23.2" />

      {/* lid */}
      <path {...sketch} strokeWidth="2.4" d="M-31 -78 H31 L29 -86 H-29 Z" />
      <path {...sketch} strokeWidth="2.4" d="M-26 -86 C-24 -96 24 -96 26 -86" />
      <path {...sketch} strokeWidth="1" opacity=".55" d="M-27 -87 C-22 -98 22 -97 25 -88" />
      {/* sip hole */}
      <path {...sketch} strokeWidth="1.8" d="M8 -92 h8" />
    </g>
  );
}

function Steam({ x, delay }: { x: number; delay: number }) {
  return (
    <g transform={`translate(${x} -102)`}>
      {[-9, 2, 12].map((dx, i) => (
        <path
          key={i}
          className="steam"
          style={{ animationDelay: `${delay + i * 0.45}s` }}
          d={`M${dx} 0c-5-5 5-10 0-15s5-10 0-15`}
          {...sketch}
          strokeWidth="1.8"
        />
      ))}
    </g>
  );
}

export function CoffeeClink({ className = "", warmth = 1 }: { className?: string; warmth?: number }) {
  const loop = { duration: 3.4, times: [0, 0.38, 0.72, 1], ease: "easeInOut" as const, repeat: Infinity, repeatDelay: 0.6 };
  return (
    <svg viewBox="0 0 260 200" className={`overflow-visible ${className}`} role="img" aria-label="Sketch of two take-away coffee cups clinking together">
      <defs>
        {/* wobbles every line a touch so it reads as hand-drawn */}
        <filter id="pencil" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" />
        </filter>
      </defs>

      {/* scribbled ground line */}
      <path {...sketch} strokeWidth="1.4" opacity=".5" d="M40 182c40-3 80 2 120-1s50 1 70 0" />

      <motion.g
        initial={{ x: 70, y: 180, rotate: 0 }}
        animate={{ x: [66, 99, 99, 66], rotate: [0, 9, 9, 0] }}
        transition={loop}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        <Cup sleeve={ACCENT} pattern="stripes" />
        <g style={{ opacity: warmth, transition: "opacity 1.2s ease" }}>
          <Steam x={-2} delay={0} />
        </g>
      </motion.g>

      <motion.g
        initial={{ x: 190, y: 180, rotate: 0 }}
        animate={{ x: [194, 161, 161, 194], rotate: [0, -9, -9, 0] }}
        transition={loop}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        <Cup sleeve={KRAFT} pattern="waves" mirror />
        <g style={{ opacity: warmth, transition: "opacity 1.2s ease" }}>
          <Steam x={2} delay={0.7} />
        </g>
      </motion.g>

      {/* the 'clink' where the lids meet */}
      <motion.g
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 0, 1, 1, 0, 0], scale: [0.4, 0.4, 1.15, 1, 0.9, 0.4] }}
        transition={{ duration: 3.4, times: [0, 0.34, 0.42, 0.62, 0.72, 1], ease: "easeOut", repeat: Infinity, repeatDelay: 0.6 }}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        {["M130 64v-14", "M116 68l-9-9", "M144 68l9-9"].map((d) => (
          <path key={d} d={d} stroke="#95BBEA" strokeWidth="2.6" strokeLinecap="round" />
        ))}
      </motion.g>
    </svg>
  );
}
