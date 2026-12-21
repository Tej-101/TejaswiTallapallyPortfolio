import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Project } from "../data/content";
import { Lock } from "lucide-react";
import { ScreenArtwork } from "./Screens";

type DeviceT = NonNullable<Project["device"]>;

/** What's on the screen: a tall page that scrolls, real screenshots that cycle, or a drawn UI. */
/** Hides the screen behind a blur with a lock badge — for work that can't be shown publicly. */
function Locked() {
  return (
    <div className="@container absolute inset-0 z-10 flex items-center justify-center bg-white/30 backdrop-blur-[14px]">
      <span className="flex items-center gap-2 rounded-full bg-ink/85 p-2 text-ivory shadow-lg @[180px]:px-3.5 @[180px]:py-2">
        <Lock size={14} strokeWidth={2.2} />
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] @[180px]:inline">Screens locked</span>
      </span>
    </div>
  );
}

function Screen({ device, content }: { device: DeviceT; content?: React.ReactNode }) {
  // locked work never renders its real screens — only a soft placeholder layout
  if (device.locked)
    return (
      <>
        {device.kind === "phone" ? (
          <div aria-hidden className="absolute inset-0" style={{ background: device.bg }}>
            <div className="absolute left-[10%] top-[10%] h-[3%] w-[45%] rounded-full bg-ink/25" />
            <div className="absolute left-[10%] top-[18%] h-[26%] w-[80%] rounded-full border-[14px] border-white/80" />
            <div className="absolute left-[10%] top-[52%] h-[9%] w-[80%] rounded-[14px] bg-white/80" />
            <div className="absolute left-[10%] top-[64%] h-[9%] w-[80%] rounded-[14px] bg-white/80" />
            <div className="absolute inset-x-0 bottom-0 h-[8%] bg-white/70" />
          </div>
        ) : (
          <div aria-hidden className="absolute inset-0" style={{ background: device.bg }}>
            <div className="absolute inset-y-0 left-0 w-[19%] bg-ink/40" />
            <div className="absolute left-[25%] top-[14%] h-[7%] w-[40%] rounded-full bg-ink/30" />
            <div className="absolute left-[25%] top-[28%] h-[30%] w-[38%] rounded-[8%] bg-ink/45" />
            <div className="absolute left-[67%] top-[28%] h-[30%] w-[28%] rounded-[8%] bg-white/80" />
            <div className="absolute left-[25%] top-[64%] h-[28%] w-[70%] rounded-[6%] bg-white/80" />
          </div>
        )}
        <Locked />
      </>
    );
  return <ScreenInner device={device} content={content} />;
}

function ScreenInner({ device, content }: { device: DeviceT; content?: React.ReactNode }) {
  const [i, setI] = useState(0);
  const n = device.slides?.length ?? 0;
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 2800);
    return () => clearInterval(t);
  }, [n]);

  if (content) return <div className="absolute inset-0">{content}</div>;
  if (device.scroll) return <img src={device.scroll} alt="" draggable={false} loading="lazy" decoding="async" className="device-scroll absolute inset-x-0 top-0 w-full" />;
  if (device.slides)
    return (
      <AnimatePresence initial={false}>
        <motion.img
          key={device.slides[i]}
          src={device.slides[i]}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.21, 1, 0.34, 1] }}
        />
      </AnimatePresence>
    );
  if (device.art) return <div className="absolute inset-0"><ScreenArtwork art={device.art} /></div>;
  return null;
}

const glass = <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.14)_0%,rgba(255,255,255,0)_38%)]" />;

/** A laptop or phone frame around the project's screen. */
export function Device({ device, alt, compact = false, content, fixed = false }: { device: DeviceT; alt: string; compact?: boolean; content?: React.ReactNode; fixed?: boolean }) {
  if (device.kind === "phone")
    return (
      <div role="img" aria-label={alt} className={`relative h-full ${fixed ? "" : compact ? "max-h-[78%]" : "max-h-[84%]"} aspect-[9/19.5] rounded-[14%/6.5%] bg-[#1F2429] p-[3.2%] shadow-[0_40px_60px_-30px_rgba(31,36,41,.6)] ring-1 ring-black/40`}>
        <div className="relative h-full w-full overflow-hidden rounded-[11%/5.2%] bg-white">
          <Screen device={device} content={content} />
          {glass}
        </div>
        <span aria-hidden className="absolute left-1/2 top-[3.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-[#1F2429]" />
        {/* side buttons */}
        <span aria-hidden className="absolute -right-[2.4%] top-[22%] h-[12%] w-[2.4%] rounded-r-[3px] bg-[#2a2927]" />
        <span aria-hidden className="absolute -left-[2.4%] top-[18%] h-[7%] w-[2.4%] rounded-l-[3px] bg-[#2a2927]" />
      </div>
    );

  return (
    <div role="img" aria-label={alt} className="relative flex w-full flex-col items-center">
      <div className={`relative w-full rounded-[14px] bg-[#1F2429] shadow-[0_40px_60px_-30px_rgba(31,36,41,.6)] ring-1 ring-black/40 ${compact ? "p-[2.6%] pt-[3.4%]" : "p-[2.2%] pt-[3%]"}`}>
        <span aria-hidden className="absolute left-1/2 top-[1.1%] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#3a3937] ring-1 ring-black/60" />
        <div className="device-screen relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-white">
          <Screen device={device} content={content} />
          {glass}
        </div>
      </div>
      <div aria-hidden className="relative h-[10px] w-[114%] rounded-b-[14px] rounded-t-[2px] bg-gradient-to-b from-[#d6d3cd] to-[#a8a49d] shadow-[0_18px_24px_-14px_rgba(31,36,41,.55)]">
        <span className="absolute left-1/2 top-0 h-[4px] w-[16%] -translate-x-1/2 rounded-b-[6px] bg-[#8f8b84]" />
      </div>
    </div>
  );
}

/** The device on a soft backdrop in the project's tone — used for the Works card and the case-study cover. */
export function DeviceStage({ device, alt, compact = false, className = "" }: { device: DeviceT; alt: string; compact?: boolean; className?: string }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${device.kind === "phone" ? "py-[8%]" : compact ? "px-[10%] pb-[4%] pt-[12%]" : "px-[9%]"} ${className}`}
      style={{ background: `radial-gradient(120% 90% at 50% 20%, #F4F5F7, ${device.bg})` }}
    >
      <Device device={device} alt={alt} compact={compact} />
    </div>
  );
}
