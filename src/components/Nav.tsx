import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Lamp, LampDesk, Menu, Volume2, VolumeX, X } from "lucide-react";
import { setDesk, useDesk } from "../lib/desk";
import { useEffect, useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection";
import { Magnetic } from "./Magnetic";

const links = [
  { id: "home", label: "About" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "play", label: "Play" },
  { id: "contact", label: "Contact" },
];
const ids = links.map((l) => l.id);
const ease = [0.16, 1, 0.3, 1] as const;

export function Nav({ hidden }: { hidden: boolean }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const desk = useDesk();
  // tuck the header away while reading down the page; bring it back on any scroll up
  const { scrollY } = useScroll();
  const [tucked, setTucked] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (y < 120) setTucked(false);
    else if (y - prev > 6) setTucked(true);
    else if (prev - y > 6) setTucked(false);
  });
  const [focusIn, setFocusIn] = useState(false);
  const away = hidden || (tucked && !focusIn && !desk.sound);
  const toggles = (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => setDesk({ night: !desk.night })}
        aria-pressed={!desk.night}
        aria-label={desk.night ? "Turn the desk lamp on (light mode)" : "Turn the desk lamp off (night mode)"}
        title={desk.night ? "Lamp on" : "Lamp off"}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper/90 text-ink backdrop-blur transition-colors hover:border-ink"
      >
        {desk.night ? <Lamp size={16} /> : <LampDesk size={16} />}
      </button>
      <div className="group/sound relative">
      <button
        type="button"
        onClick={() => setDesk({ sound: !desk.sound })}
        aria-expanded={desk.sound}
        aria-controls="music-taste"
        aria-pressed={desk.sound}
        aria-label={desk.sound ? "Turn desk sounds off" : "Turn desk sounds on"}
        title={desk.sound ? "Sound on" : "Sound off"}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper/90 text-ink backdrop-blur transition-colors hover:border-ink"
      >
        {desk.sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
      {/* what's on my headphones — just my taste, nothing actually plays */}
      <div
        id="music-taste"
        aria-hidden={!desk.sound}
        className={`absolute right-0 top-[calc(100%+10px)] w-[240px] rounded-[14px] border border-line bg-paper p-3.5 text-left shadow-[0_18px_30px_-18px_rgba(31,36,41,.45)] transition-all duration-300 ${desk.sound ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-1 opacity-0"}`}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">On my headphones</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {["K-pop", "Tollywood", "Hindi pop", "Tamil pop", "Pop", "Bhajan", "R&B", "Indie"].map((g) => (
            <li key={g} className="rounded-full bg-cornflower/35 px-2.5 py-1 text-[12px] font-medium text-ink">
              {g}
            </li>
          ))}
        </ul>
      </div>
      </div>
    </div>
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 pt-5 md:px-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: away ? -96 : 0, opacity: away ? 0 : 1 }}
        transition={{ duration: hidden ? 0.8 : 0.5, ease }}
        onFocusCapture={() => setFocusIn(true)}
        onBlurCapture={() => setFocusIn(false)}
      >
        <Magnetic>
          <a href="#home" className="flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-ivory ring-1 ring-ivory/20" data-cursor="Top">
            <span className="font-display text-[13px] font-semibold tracking-normal">Tejaswi Tallapally</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </a>
        </Magnetic>

        <nav aria-label="Primary" className="absolute left-1/2 top-5 hidden -translate-x-1/2 md:block">
          <ul className={`flex items-center gap-1 rounded-full border border-line p-1 backdrop-blur-md transition-[background-color,box-shadow] duration-500 ${scrolled ? "bg-paper/95 shadow-[0_14px_30px_-20px_rgba(31,36,41,.55)]" : "bg-paper/80"}`}>
            {links.map((l) => (
              <li key={l.id}>
                <Magnetic strength={0.25}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`group/link relative block rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${active === l.id ? "text-ivory" : "text-ink/70 hover:text-ink"}`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/link:-translate-y-full">{l.label}</span>
                    <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/link:translate-y-0">{l.label}</span>
                  </span>
                </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
        {toggles}
        <button
          className="flex h-9 items-center gap-2 rounded-full border border-line bg-paper/90 px-3.5 backdrop-blur md:hidden"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Menu</span>
          <Menu size={16} />
        </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[70] flex flex-col bg-ink px-6 pb-8 pt-6 text-ivory"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex items-center justify-between">
              <span className="label !text-ivory/60">Menu</span>
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <ul className="mt-auto space-y-1">
              {links.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 py-1 text-[12vw] font-bold"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="font-mono text-[12px] font-normal tracking-normal text-ivory/50">0{i + 1}</span>
                    <span className={active === l.id ? "text-accent" : ""}>{l.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="label mt-10 !text-ivory/50">Boston, MA</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
