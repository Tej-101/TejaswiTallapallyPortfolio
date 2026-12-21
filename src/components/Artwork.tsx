import type { ArtVariant, Visual as VisualT } from "../data/content";
import { BudgetSnapshot, EduQuestSnapshot, PawsSnapshot, SiplySnapshot, SystemSnapshot, TastySnapshot } from "./Snapshots";

const INK = "#1F2429";
const IVORY = "#E4E6E9";
const ACCENT = "#930500";

/** Generated editorial compositions used until real images are supplied. */
function Art({ art }: { art: ArtVariant }) {
  switch (art) {
    case "portrait":
      return (
        <>
          <circle cx="58" cy="40" r="20" fill={INK} />
          <path d="M18 100 C18 72 38 62 58 62 S98 72 98 100Z" fill={INK} />
          <circle cx="40" cy="38" r="20" fill={ACCENT} style={{ mixBlendMode: "multiply" }} />
          <circle cx="64" cy="38" r="2.4" fill={IVORY} />
          <path d="M8 12h22" stroke={INK} strokeWidth="1.2" />
          <path d="M8 16h14" stroke={INK} strokeWidth="1.2" />
        </>
      );
    case "orbit":
      return (
        <>
          {[38, 28, 18].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} fill="none" stroke={INK} strokeWidth="0.8" />
          ))}
          <circle cx="50" cy="50" r="8" fill={INK} />
          <circle cx="83" cy="31" r="5" fill={ACCENT} />
          <circle cx="30" cy="68" r="3" fill={INK} />
          <circle cx="66" cy="73" r="2" fill={ACCENT} />
        </>
      );
    case "grid":
      return (
        <>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = (i % 4) * 25;
            const y = Math.floor(i / 4) * 25;
            const k = [0, 5, 10, 15].includes(i) ? "ink" : [3, 12].includes(i) ? "acc" : [6, 9].includes(i) ? "q" : "";
            return (
              <g key={i}>
                <rect x={x} y={y} width="25" height="25" fill="none" stroke={INK} strokeWidth="0.5" opacity="0.35" />
                {k === "ink" && <rect x={x + 3} y={y + 3} width="19" height="19" fill={INK} />}
                {k === "acc" && <circle cx={x + 12.5} cy={y + 12.5} r="9.5" fill={ACCENT} />}
                {k === "q" && <path d={`M${x} ${y + 25} A25 25 0 0 1 ${x + 25} ${y}L${x + 25} ${y + 25}Z`} fill={INK} opacity="0.85" />}
              </g>
            );
          })}
        </>
      );
    case "arch":
      return (
        <>
          <circle cx="68" cy="30" r="13" fill={ACCENT} />
          <path d="M10 100V55a20 20 0 0 1 40 0v45" fill={INK} />
          <path d="M56 100V70a14 14 0 0 1 28 0v30" fill="none" stroke={INK} strokeWidth="2" />
          <path d="M0 88h100" stroke={INK} strokeWidth="0.8" />
        </>
      );
    case "stripes":
      return (
        <>
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M${-40 + i * 10} 100 L${10 + i * 10} 0`} stroke={INK} strokeWidth={i % 4 === 0 ? 3 : 0.7} />
          ))}
          <rect x="54" y="54" width="34" height="34" fill={ACCENT} />
          <rect x="54" y="54" width="34" height="34" fill="none" stroke={INK} strokeWidth="1" transform="translate(-5 -5)" />
        </>
      );
    case "type":
      return (
        <>
          <text x="6" y="74" fontFamily="Bricolage Grotesque, Arial" fontWeight="800" fontSize="66" letterSpacing="-5" fill={INK}>
            Aa
          </text>
          <rect x="8" y="82" width="46" height="4" fill={ACCENT} />
          <path d="M8 14h40M8 19h28M8 24h34" stroke={INK} strokeWidth="1" />
        </>
      );
    case "waves":
      return (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d={`M-5 ${22 + i * 9} C 20 ${12 + i * 9}, 35 ${32 + i * 9}, 55 ${22 + i * 9} S 90 ${12 + i * 9}, 110 ${22 + i * 9}`}
              fill="none"
              stroke={i === 3 ? ACCENT : INK}
              strokeWidth={i === 3 ? 2.6 : 0.9}
            />
          ))}
          <rect x="62" y="60" width="26" height="26" rx="13" fill={INK} />
        </>
      );
    case "blocks":
      return (
        <>
          <rect x="14" y="16" width="72" height="48" rx="4" fill={IVORY} />
          <rect x="20" y="24" width="30" height="4" rx="2" fill={INK} />
          <rect x="20" y="33" width="58" height="3" rx="1.5" fill={INK} opacity=".25" />
          <rect x="20" y="40" width="44" height="3" rx="1.5" fill={INK} opacity=".25" />
          <rect x="20" y="50" width="22" height="7" rx="3.5" fill={ACCENT} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={24 + i * 17} cy="78" r="4" fill={i < 2 ? ACCENT : "none"} stroke={IVORY} strokeWidth="1" />
          ))}
          <path d="M28 78h38" stroke={IVORY} strokeWidth="0.8" opacity=".6" />
        </>
      );
    case "signal":
      return (
        <>
          {Array.from({ length: 81 }).map((_, i) => (
            <circle key={i} cx={10 + (i % 9) * 10} cy={10 + Math.floor(i / 9) * 10} r="0.6" fill={IVORY} opacity=".35" />
          ))}
          <path d="M6 58h24l6-16 10 34 8-26 5 8h35" fill="none" stroke={IVORY} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="78" cy="24" r="9" fill="#9ED9E8" />
        </>
      );
    case "pawsSnap":
      return <PawsSnapshot />;
    case "tastySnap":
      return <TastySnapshot />;
    case "siplySnap":
      return <SiplySnapshot />;
    case "eduquestSnap":
      return <EduQuestSnapshot />;
    case "budgetSnap":
      return <BudgetSnapshot />;
    case "systemSnap":
      return <SystemSnapshot />;
    case "paw":
      return (
        <>
          <circle cx="70" cy="34" r="30" fill={IVORY} opacity=".55" />
          <ellipse cx="44" cy="64" rx="17" ry="14" fill={INK} />
          <circle cx="24" cy="45" r="6.5" fill={INK} />
          <circle cx="37" cy="34" r="6.5" fill={INK} />
          <circle cx="52" cy="34" r="6.5" fill={INK} />
          <circle cx="65" cy="45" r="6.5" fill={INK} />
          <circle cx="80" cy="80" r="6" fill={ACCENT} />
        </>
      );
    case "bloom":
      return (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="50"
              cy="30"
              rx="11"
              ry="20"
              fill={a % 120 === 0 ? ACCENT : INK}
              opacity={a % 120 === 0 ? 0.85 : 0.9}
              transform={`rotate(${a} 50 50)`}
              style={{ mixBlendMode: "multiply" }}
            />
          ))}
          <circle cx="50" cy="50" r="7" fill={IVORY} />
        </>
      );
    default:
      return null;
  }
}

export function Artwork({ art, tone }: { art: ArtVariant; tone: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="100" height="100" fill={tone} />
      <Art art={art} />
    </svg>
  );
}

/** Shows a real image when `src` is set (black & white until hovered), otherwise generated artwork. */
export function Visual({ visual, className = "", sizes, style }: { visual: VisualT; className?: string; sizes?: string; style?: React.CSSProperties }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={style} role="img" aria-label={visual.alt}>
      {visual.src ? (
        <img
          src={visual.src}
          alt=""
          loading="lazy"
          decoding="async"
          sizes={sizes}
          draggable={false}
          className="bw absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: visual.focus ?? "50% 50%" }}
        />
      ) : (
        <Artwork art={visual.art} tone={visual.tone} />
      )}
    </div>
  );
}
