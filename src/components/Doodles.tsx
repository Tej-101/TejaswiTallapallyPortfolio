import { useId } from "react";

/* Clean, typographic touches: text set on curves and folded paper corners. */

/** A line of text set on a gentle arc. bend > 0 curves up (smile), < 0 curves down. */
export function CurvedText({
  text,
  className = "",
  bend = 10,
  size = 15,
  weight = 600,
  spacing = 0.5,
  font = "var(--font-display)",
}: {
  text: string;
  className?: string;
  bend?: number;
  size?: number;
  weight?: number;
  spacing?: number;
  font?: string;
}) {
  const id = "c" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 200 44" className={`overflow-visible ${className}`} aria-hidden>
      <path id={id} d={`M8 ${26 + bend / 2} Q100 ${26 - bend * 1.5} 192 ${26 + bend / 2}`} fill="none" />
      <text fill="currentColor" fontFamily={font} fontSize={size} fontWeight={weight} letterSpacing={spacing}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/** Text in a flowing script that rides a wave. */
export function WavyText({ text, className = "", size = 16 }: { text: string; className?: string; size?: number }) {
  const id = "w" + useId().replace(/[^a-zA-Z0-9]/g, "");
  // a gentle sine wave across the box
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = 4 + i * 8;
    const y = 30 + Math.sin((i / 40) * Math.PI * 3) * 9;
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 328 56" className={`overflow-visible ${className}`} role="img" aria-label={text}>
      <path id={id} d={pts} fill="none" />
      <text fill="currentColor" fontFamily="'Dancing Script', cursive" fontSize={size} fontWeight={600}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/** Text running round a circle, slowly turning, with something in the middle. */
export function CircleText({ text, className = "", children }: { text: string; className?: string; children?: React.ReactNode }) {
  const id = "r" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className={className} aria-hidden>
      <div className="relative h-full w-full">
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full overflow-visible">
        <path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
        <text fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.6">
          <textPath href={`#${id}`} textLength={284} lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
      </div>
    </div>
  );
}

/** A folded (dog-eared) top-right corner. Put inside a `relative` element that has the `fold` class. */
export function FoldCorner({ size = 22, tone = "#D3D6DB" }: { size?: number; tone?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 z-[2]"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(225deg, transparent 50%, ${tone} 50%, #fbf9f4 100%)`,
        boxShadow: "-2px 2px 4px rgba(31,36,41,.12)",
        borderBottomLeftRadius: 3,
      }}
    />
  );
}
