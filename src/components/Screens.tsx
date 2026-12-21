/* Screen-shaped UI drawings for projects without real screenshots yet.
   Laptop screens are 16:10 (viewBox 0 0 320 200); phone screens are 9:19.5 (viewBox 0 0 180 390). */
import { BudgetSnapshot, EduQuestSnapshot, SiplySnapshot } from "./Snapshots";

const fill = "h-full w-full [&>svg]:h-full [&>svg]:w-full";

/** CareBridge — calm patient portal: sidebar, next appointment, results in mono. */
function CareBridgeScreen() {
  const P = "#063247", C = "#9ED9E8", L = "#EAF6F9";
  const sans = "Nunito, Instrument Sans, Arial";
  const mono = "'IBM Plex Mono', 'Courier New', monospace";
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <rect width="320" height="200" fill={L} />
      <rect width="62" height="200" fill={P} />
      <circle cx="18" cy="20" r="6" fill={C} />
      <text x="28" y="23" fontFamily={sans} fontWeight="800" fontSize="7" fill="#fff">CareBridge</text>
      {["Home", "Appointments", "Results", "Messages"].map((t, i) => (
        <g key={t} transform={`translate(8 ${44 + i * 18})`}>
          <rect width="46" height="13" rx="6.5" fill={i === 0 ? C : "transparent"} opacity={i === 0 ? 1 : 0} />
          <text x="7" y="9" fontFamily={sans} fontSize="5.6" fontWeight="700" fill={i === 0 ? P : "#fff"} opacity={i === 0 ? 1 : 0.7}>{t}</text>
        </g>
      ))}
      <text x="76" y="26" fontFamily={sans} fontSize="6" fill={P} opacity=".6">Good morning, Maya</text>
      <text x="76" y="40" fontFamily={sans} fontWeight="800" fontSize="11" fill={P}>How are you feeling today?</text>
      {/* next appointment */}
      <g transform="translate(76 52)">
        <rect width="130" height="62" rx="10" fill={P} />
        <text x="10" y="15" fontFamily={mono} fontSize="4.6" fill={C}>NEXT APPOINTMENT</text>
        <text x="10" y="30" fontFamily={sans} fontWeight="800" fontSize="8.5" fill="#fff">Dr. Lena Ortiz</text>
        <text x="10" y="40" fontFamily={sans} fontSize="5.4" fill="#fff" opacity=".7">Thu, Nov 20 · 10:30 AM</text>
        <rect x="10" y="46" width="44" height="11" rx="5.5" fill={C} />
        <text x="32" y="53.5" textAnchor="middle" fontFamily={sans} fontWeight="800" fontSize="4.8" fill={P}>Check in</text>
      </g>
      {/* status pills */}
      <g transform="translate(214 52)">
        <rect width="92" height="62" rx="10" fill="#fff" />
        <text x="10" y="15" fontFamily={mono} fontSize="4.6" fill={P} opacity=".6">STATUS</text>
        {[["Lab results", "Ready", "#2E9E6B"], ["Refill", "In review", "#C98A1B"], ["Referral", "Sent", P]].map(([k, v, c], i) => (
          <g key={k} transform={`translate(10 ${24 + i * 12})`}>
            <text y="4" fontFamily={sans} fontSize="5" fill={P}>{k}</text>
            <rect x="44" y="-3.5" width="30" height="9" rx="4.5" fill={c} opacity=".15" />
            <text x="59" y="2.8" textAnchor="middle" fontFamily={sans} fontWeight="800" fontSize="4.2" fill={c}>{v}</text>
          </g>
        ))}
      </g>
      {/* results table */}
      <g transform="translate(76 122)">
        <rect width="230" height="66" rx="10" fill="#fff" />
        <text x="10" y="15" fontFamily={sans} fontWeight="800" fontSize="6.8" fill={P}>Recent results</text>
        {[["Glucose", "92 mg/dL", "Normal"], ["Cholesterol", "178 mg/dL", "Normal"], ["Vitamin D", "24 ng/mL", "Low"]].map(([a, b, c], i) => (
          <g key={a} transform={`translate(10 ${28 + i * 13})`}>
            <rect y="-6" width="210" height="11" rx="3" fill={i % 2 ? "#fff" : L} />
            <text x="5" y="1.8" fontFamily={sans} fontSize="5.2" fill={P}>{a}</text>
            <text x="90" y="1.8" fontFamily={mono} fontSize="5" fill={P}>{b}</text>
            <text x="200" y="1.8" textAnchor="end" fontFamily={sans} fontWeight="800" fontSize="4.8" fill={c === "Low" ? "#C98A1B" : "#2E9E6B"}>{c}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Podium — speaking coach on a phone: streak, scenario, mic and live feedback. */
function PodiumScreen() {
  const ink = "#1F2429", rose = "#E2577A", blush = "#F2D7DE";
  const f = "Instrument Sans, Arial";
  return (
    <svg viewBox="0 0 180 390" className="h-full w-full">
      <rect width="180" height="390" fill="#FFF8F9" />
      <text x="16" y="52" fontFamily={f} fontSize="8" fill={ink} opacity=".55">Today's practice</text>
      <text x="16" y="70" fontFamily="Bricolage Grotesque, Arial" fontWeight="800" fontSize="16" fill={ink}>Stand-up update</text>
      <g transform="translate(124 40)">
        <rect width="42" height="20" rx="10" fill={blush} />
        <text x="21" y="13.5" textAnchor="middle" fontFamily={f} fontWeight="700" fontSize="8" fill={rose}>🔥 12</text>
      </g>
      {/* scenario card */}
      <g transform="translate(16 86)">
        <rect width="148" height="70" rx="14" fill={ink} />
        <text x="12" y="20" fontFamily={f} fontSize="6.5" fill="#fff" opacity=".6">SCENARIO</text>
        <text x="12" y="36" fontFamily={f} fontWeight="700" fontSize="9" fill="#fff">Share a blocker with</text>
        <text x="12" y="48" fontFamily={f} fontWeight="700" fontSize="9" fill="#fff">your team in 60 s</text>
        <rect x="12" y="55" width="124" height="4" rx="2" fill="#fff" opacity=".15" />
        <rect x="12" y="55" width="78" height="4" rx="2" fill={rose} />
      </g>
      {/* live transcript */}
      <g transform="translate(16 172)">
        <rect width="128" height="38" rx="12" fill={blush} />
        <text x="10" y="16" fontFamily={f} fontSize="7" fill={ink}>“Yesterday I finished the</text>
        <text x="10" y="28" fontFamily={f} fontSize="7" fill={ink}>login flow, and today…”</text>
      </g>
      <g transform="translate(40 220)">
        <rect width="124" height="26" rx="10" fill="#fff" stroke={ink} strokeOpacity=".1" />
        <text x="10" y="11" fontFamily={f} fontWeight="700" fontSize="6.5" fill={rose}>Pace 132 wpm · great</text>
        <text x="10" y="20" fontFamily={f} fontSize="6" fill={ink} opacity=".6">2 filler words — nice and clear</text>
      </g>
      {/* waveform + mic */}
      {Array.from({ length: 22 }).map((_, i) => {
        const h = 6 + Math.abs(Math.sin(i * 1.3)) * 22;
        return <rect key={i} x={24 + i * 6} y={286 - h / 2} width="3" height={h} rx="1.5" fill={i < 14 ? rose : ink} opacity={i < 14 ? 1 : 0.15} />;
      })}
      <circle cx="90" cy="340" r="24" fill={rose} />
      <rect x="85" y="327" width="10" height="18" rx="5" fill="#fff" />
      <path d="M80 340a10 10 0 0 0 20 0M90 350v5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export type ScreenArt = "carebridge" | "podium" | "siply" | "eduquest" | "budget";

export function ScreenArtwork({ art }: { art: ScreenArt }) {
  switch (art) {
    case "carebridge":
      return <CareBridgeScreen />;
    case "podium":
      return <PodiumScreen />;
    case "siply":
      // just the phone's screen from the snapshot, cropped to the device
      return <div className={`${fill} bg-[#F7FBFF]`}><SiplySnapshot vb="127 46 146 316" fit="slice" /></div>;
    case "eduquest":
      return <div className={`${fill} bg-[#1B1033]`}><EduQuestSnapshot vb="-24 62 448 290" /></div>;
    case "budget":
      return <div className={`${fill} bg-[#EFE6DA]`}><BudgetSnapshot vb="-43 58 486 304" /></div>;
  }
}

/* ---------- extra screens for the auto-scrolling strip ---------- */
type Pal = { bg: string; ink: string; accent: string; soft: string; card: string };
export const screenPal: Record<ScreenArt, { pal: Pal; a: string; b: string }> = {
  carebridge: { pal: { bg: "#EAF6F9", ink: "#063247", accent: "#2E8FB0", soft: "#CFE7EE", card: "#fff" }, a: "Find a doctor", b: "Lab results" },
  podium: { pal: { bg: "#FFF8F9", ink: "#1F2429", accent: "#E2577A", soft: "#F2D7DE", card: "#fff" }, a: "Lessons", b: "Your progress" },
  siply: { pal: { bg: "#F7FBFF", ink: "#1F2429", accent: "#3D7BE0", soft: "#E3EEFB", card: "#fff" }, a: "History", b: "This week" },
  eduquest: { pal: { bg: "#1B1033", ink: "#FFFFFF", accent: "#B8FF3C", soft: "#3A2470", card: "#2A1A52" }, a: "Quests", b: "Lesson 07" },
  budget: { pal: { bg: "#F6F1EA", ink: "#1F2429", accent: "#D9622B", soft: "#EFE6DA", card: "#fff" }, a: "Forge · Plans", b: "Rent forecast" },
};

const DF = "Bricolage Grotesque, Arial";
const line = (x: number, y: number, w: number, c: string, o = 0.2, h = 3) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={o} />;

/** A list or a detail page drawn in a project's colours — so every app has a few screens to scroll through. */
export function GenericScreen({ art, variant, kind }: { art: ScreenArt; variant: "a" | "b"; kind: "laptop" | "phone" }) {
  const { pal: p, a, b } = screenPal[art];
  const title = variant === "a" ? a : b;
  if (kind === "laptop")
    return (
      <svg viewBox="0 0 320 200" className="h-full w-full">
        <rect width="320" height="200" fill={p.bg} />
        <rect width="320" height="22" fill={p.card} />
        <circle cx="14" cy="11" r="4.5" fill={p.accent} />
        {[0, 1, 2, 3].map((i) => line(240 - i * 34, 10, 22, p.ink, 0.35))}
        <text x="18" y="44" fontFamily={DF} fontWeight="800" fontSize="12" fill={p.ink}>{title}</text>
        {variant === "a" ? (
          <>
            <rect x="18" y="52" width="110" height="12" rx="6" fill={p.card} />
            {line(26, 56.5, 60, p.ink, 0.25)}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = 18 + (i % 3) * 97, y = 72 + Math.floor(i / 3) * 62;
              return (
                <g key={i}>
                  <rect x={x} y={y} width="89" height="54" rx="7" fill={p.card} />
                  <rect x={x + 6} y={y + 6} width="24" height="24" rx={i % 2 ? 12 : 5} fill={i === 0 ? p.accent : p.soft} />
                  {line(x + 36, y + 10, 40, p.ink, 0.7, 3.5)}
                  {line(x + 36, y + 18, 30, p.ink, 0.25)}
                  {line(x + 6, y + 38, 70, p.ink, 0.15)}
                  {line(x + 6, y + 45, 50, p.ink, 0.15)}
                </g>
              );
            })}
          </>
        ) : (
          <>
            <rect x="18" y="52" width="180" height="132" rx="9" fill={p.card} />
            {Array.from({ length: 12 }).map((_, i) => {
              const h = 20 + Math.abs(Math.sin(i * 0.9 + 1)) * 70;
              return <rect key={i} x={30 + i * 13.5} y={170 - h} width="8" height={h} rx="3" fill={i === 8 ? p.accent : p.soft} />;
            })}
            {line(30, 62, 60, p.ink, 0.6, 4)}
            <rect x="206" y="52" width="96" height="62" rx="9" fill={p.accent} />
            {line(214, 62, 40, p.card, 0.8)}
            <text x="214" y="90" fontFamily={DF} fontWeight="800" fontSize="16" fill={p.card}>{art === "budget" ? "$660" : art === "eduquest" ? "XP 660" : "82%"}</text>
            <rect x="206" y="122" width="96" height="62" rx="9" fill={p.card} />
            {[0, 1, 2].map((i) => line(214, 134 + i * 14, 70 - i * 12, p.ink, 0.25))}
          </>
        )}
      </svg>
    );
  return (
    <svg viewBox="0 0 180 390" className="h-full w-full">
      <rect width="180" height="390" fill={p.bg} />
      <text x="16" y="62" fontFamily={DF} fontWeight="800" fontSize="16" fill={p.ink}>{title}</text>
      {variant === "a" ? (
        <>
          <rect x="16" y="74" width="148" height="22" rx="11" fill={p.card} />
          {line(28, 83.5, 70, p.ink, 0.25)}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(16 ${108 + i * 50})`}>
              <rect width="148" height="42" rx="12" fill={p.card} />
              <rect x="8" y="8" width="26" height="26" rx="8" fill={i === 1 ? p.accent : p.soft} />
              {line(42, 13, 64, p.ink, 0.7, 4)}
              {line(42, 23, 44, p.ink, 0.25)}
              <circle cx="132" cy="21" r="5" fill={i < 3 ? p.accent : p.soft} />
            </g>
          ))}
        </>
      ) : (
        <>
          <text x="16" y="110" fontFamily={DF} fontWeight="800" fontSize="34" fill={p.accent}>{art === "siply" ? "12.4 L" : art === "podium" ? "12 days" : "82%"}</text>
          {line(16, 120, 80, p.ink, 0.3)}
          <rect x="16" y="138" width="148" height="110" rx="14" fill={p.card} />
          {Array.from({ length: 7 }).map((_, i) => {
            const h = 20 + Math.abs(Math.sin(i * 1.4 + 0.5)) * 60;
            return <rect key={i} x={30 + i * 18} y={234 - h} width="10" height={h} rx="4" fill={i === 4 ? p.accent : p.soft} />;
          })}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${16 + i * 77} 258)`}>
              <rect width="71" height="58" rx="12" fill={i ? p.card : p.ink} />
              {line(8, 12, 30, i ? p.ink : p.bg, 0.5)}
              {line(8, 30, 44, i ? p.ink : p.bg, 0.9, 6)}
            </g>
          ))}
        </>
      )}
      <rect x="0" y="350" width="180" height="40" fill={p.card} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={30 + i * 40} cy="368" r="5" fill={i === (variant === "a" ? 1 : 2) ? p.accent : p.soft} />)}
    </svg>
  );
}

/** Low-fidelity wireframe frames — grey boxes, crossed image placeholders, no colour. */
export function Wireframe({ kind, layout }: { kind: "laptop" | "phone"; layout: number }) {
  const s = "#1F2429";
  const box = (x: number, y: number, w: number, h: number, img = false) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="none" stroke={s} strokeOpacity=".45" strokeWidth="1" />
      {img && <path d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} stroke={s} strokeOpacity=".2" strokeWidth=".8" />}
    </g>
  );
  const ln = (x: number, y: number, w: number) => <rect x={x} y={y} width={w} height="3" rx="1.5" fill={s} opacity=".18" />;
  if (kind === "laptop")
    return (
      <svg viewBox="0 0 320 200" className="h-full w-full">
        <rect width="320" height="200" fill="#F4F5F7" />
        {box(10, 8, 300, 16)}
        {layout === 0 && (<>{box(10, 32, 300, 70, true)}{ln(20, 112, 120)}{ln(20, 120, 90)}{[0, 1, 2].map((i) => box(10 + i * 102, 134, 96, 56, true))}</>)}
        {layout === 1 && (<>{box(10, 32, 70, 158)}{[0, 1, 2, 3, 4].map((i) => ln(18, 44 + i * 12, 50))}{[0, 1, 2, 3, 4, 5].map((i) => box(88 + (i % 3) * 75, 32 + Math.floor(i / 3) * 80, 68, 72, true))}</>)}
        {layout === 2 && (<>{box(10, 32, 170, 158, true)}{ln(192, 40, 90)}{ln(192, 50, 110)}{ln(192, 58, 100)}{box(192, 74, 118, 40)}{box(192, 122, 118, 40)}{box(192, 172, 60, 18)}</>)}
      </svg>
    );
  return (
    <svg viewBox="0 0 180 390" className="h-full w-full">
      <rect width="180" height="390" fill="#F4F5F7" />
      {ln(16, 44, 70)}
      {layout === 0 && (<>{box(16, 60, 148, 120, true)}{ln(16, 194, 110)}{ln(16, 204, 80)}{box(16, 330, 148, 28)}</>)}
      {layout === 1 && (<>{box(16, 60, 148, 22)}{[0, 1, 2, 3, 4].map((i) => box(16, 94 + i * 48, 148, 40))}</>)}
      {layout === 2 && (<><circle cx="90" cy="140" r="58" fill="none" stroke={s} strokeOpacity=".45" />{box(16, 220, 70, 30)}{box(94, 220, 70, 30)}{box(16, 262, 148, 70, true)}</>)}
      {box(0, 352, 180, 38)}
    </svg>
  );
}
