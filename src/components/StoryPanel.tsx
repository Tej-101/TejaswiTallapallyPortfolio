import { AnimatePresence, motion } from "framer-motion";
import { holdScroll, releaseScroll } from "../lib/scroll";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { chapters, heroLayout } from "../data/content";
import { PhotoFrame } from "./FloatingPhoto";

const ease = [0.16, 1, 0.3, 1] as const;

export function StoryPanel({
  id,
  shared,
  onClose,
}: {
  id: string;
  shared: boolean; // true when opened from a hero photo → photo flies to centre
  onClose: () => void;
}) {
  const idx = chapters.findIndex((c) => c.id === id);
  const chapter = chapters[idx];
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    holdScroll();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      releaseScroll();
      returnTo?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        // simple focus trap
        const f = dialogRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ratio = heroLayout[chapter.id].ratio;
  const fold = chapters.indexOf(chapter) % 2 === 1;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="story-title" ref={dialogRef}>
      <motion.div
        className="absolute inset-0 bg-ivory/90 backdrop-blur-[6px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        onClick={onClose}
      />

      <div data-lenis-prevent className="relative flex h-full flex-col overflow-y-auto overscroll-contain" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {/* top bar */}
        <motion.div
          className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-6"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="label">Off the board</span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="group flex h-11 items-center gap-2 rounded-full border border-line bg-paper pl-4 pr-1.5 transition-colors hover:bg-ink hover:text-ivory"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.14em]">Close</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-ivory transition-transform duration-500 group-hover:rotate-90 group-hover:bg-accent">
              <X size={15} />
            </span>
          </button>
        </motion.div>

        {/* body */}
        <div className="mx-auto grid w-full max-w-[1240px] flex-1 items-center gap-8 px-5 pb-10 md:grid-cols-12 md:gap-12 md:px-8" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="flex justify-center md:col-span-5">
            <motion.div
              key={`frame-${chapter.id}`}
              layoutId={shared ? `photo-${chapter.id}` : undefined}
              className="is-color relative w-[min(62vw,280px)] md:w-[min(30vw,400px)]"
              initial={shared ? undefined : { opacity: 0, y: 40, rotate: -4 }}
              animate={shared ? { rotate: -2 } : { opacity: 1, y: 0, rotate: -2 }}
              exit={shared ? undefined : { opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <PhotoFrame chapter={chapter} ratio={ratio} large fold={fold} />
            </motion.div>
          </div>

          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={chapter.id}
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
                }}
              >
                <h2 id="story-title" className="display mt-4 overflow-hidden pb-[0.06em] text-[clamp(36px,5vw,76px)] font-bold">
                  <motion.span className="block" variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease } } }}>
                    {chapter.title}
                  </motion.span>
                </h2>

                <div className="mt-6 max-w-[56ch] space-y-4 text-[17px] text-ink/80 md:text-[18px]">
                  {chapter.paragraphs.map((p, i) => (
                    <motion.p key={i} variants={item}>
                      {p}
                    </motion.p>
                  ))}
                </div>

                {chapter.perks && (
                  <motion.div variants={item} className="mt-9 max-w-[640px]">
                    <p className="label">Pinned notes</p>
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                      {chapter.perks.map((k, i) => (
                        <li
                          key={k.title}
                          className="sticky-note relative rounded-[4px] px-5 pb-5 pt-6"
                          style={{ ["--note" as string]: ["#DCE8F8", "#F4F5F7", "#F4F5F7", "#DCE8F8"][i % 4], rotate: `${[-1.6, 1.2, 0.8, -1][i % 4]}deg` }}
                        >
                          <span aria-hidden className="magnet absolute left-1/2 top-[-7px] -translate-x-1/2" style={{ background: ["var(--color-accent)", "var(--color-cornflower)"][i % 2] }} />
                          <p className="font-display text-[20px] font-semibold leading-tight tracking-[-0.02em]" style={{ color: "var(--color-accent)" }}>{k.title}</p>
                          <p className="mt-2 text-[15px] leading-snug text-ink/80">{k.note}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {chapter.timeline && (
                  <ul className="mt-8 max-w-[640px] border-b border-line">
                    {chapter.timeline.map((t) => (
                      <motion.li key={t.what} variants={item} className="grid gap-1 border-t border-line py-5 md:grid-cols-[150px_1fr] md:gap-6">
                        <span className="label pt-1.5 !text-accent">{t.when}</span>
                        <div>
                          <p className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em]">{t.what}</p>
                          <p className="text-mute">{t.where}</p>
                          {t.detail && <p className="mt-2 text-[15px] text-ink/75">{t.detail}</p>}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                )}

                {chapter.tags && (
                  <motion.ul variants={item} className="mt-7 flex max-w-[560px] flex-wrap gap-2">
                    {chapter.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-paper px-4 py-1.5 text-[15px]">
                        {t}
                      </li>
                    ))}
                  </motion.ul>
                )}

                {chapter.link && (
                  <motion.a
                    variants={item}
                    href={chapter.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-ivory"
                  >
                    {chapter.link.label}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </motion.a>
                )}
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
