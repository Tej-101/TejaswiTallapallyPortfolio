import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project, ProcessFolder } from "../data/content";
import { caseExtras, type CaseExtra } from "../data/caseStudy";
import { Device } from "./Device";
import { BlockTower, type TBlock } from "./BlockTower";
import { GenericScreen, ScreenArtwork, Wireframe } from "./Screens";

const kEase = [0.21, 1, 0.34, 1] as const;
type Shot = { src: string; caption: string };

/* ---------- hero: giant title behind the device ---------- */
export function CaseHero({ project, delay }: { project: Project; delay: number }) {
  const d = project.device;
  const words = project.title.split(" ");
  const phoneTitle = d?.kind === "phone";
  // long multi-word titles go on two lines so the letters can stay huge
  const lines = phoneTitle && project.title.length > 11 && words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [project.title];
  const longest = Math.max(...lines.map((l) => l.length));
  const size = `min(${(88 / longest).toFixed(1)}vw, ${Math.round(1100 / longest)}px, 150px)`;
  const phone = d?.kind === "phone";

  return (
    <div className="case-card relative overflow-hidden rounded-[28px] border border-ink/[0.06]" style={{ background: `radial-gradient(130% 100% at 50% 0%, #F7F8FA, ${d?.bg ?? project.visual.tone})` }}>

      <div className="relative flex flex-col items-center pt-[clamp(28px,4vw,56px)]">
        <h2 id="project-title" className="display relative z-0 w-full text-center font-black uppercase leading-[0.84] tracking-[-0.045em] text-[#1F2429]" style={{ fontSize: size }}>
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: kEase, delay: delay + i * 0.08 }}>
                {l}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* the device sits below the title, with clear space between them */}
        <div className={`relative mt-[clamp(36px,5vw,72px)] flex w-full justify-center ${phone ? "h-[clamp(380px,46vw,560px)] -mb-[clamp(60px,7vw,110px)]" : "mb-[clamp(28px,4vw,56px)]"}`}>
        {/* little doodles */}
        <motion.svg aria-hidden viewBox="0 0 120 60" className="absolute left-[7%] top-[18%] z-10 w-[min(14vw,150px)] text-accent" initial={{ pathLength: 0, opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.6 }}>
          <motion.path d="M4 40c14-26 26 18 40-6s22 14 34-6 18 10 36-10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: delay + 0.6 }} />
        </motion.svg>
        <motion.svg aria-hidden viewBox="0 0 60 60" className="absolute right-[8%] top-[26%] z-10 w-[min(7vw,70px)] text-ink" initial={{ opacity: 0, rotate: -40 }} animate={{ opacity: 1, rotate: 0 }} transition={{ delay: delay + 0.8, duration: 0.9, ease: kEase }}>
          <path d="M30 6v14M30 40v14M6 30h14M40 30h14M13 13l9 9M38 38l9 9M47 13l-9 9M22 38l-9 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </motion.svg>

        {d && (
          <motion.div
            className={`relative z-10 ${phone ? "h-full" : "w-[min(64%,740px)]"}`}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.3, ease: kEase, delay: delay + 0.15 }}
          >
            <Device device={d} alt={project.visual.alt} fixed />
          </motion.div>
        )}
        </div>
      </div>
    </div>
  );
}

/* ---------- auto-scrolling screens in device frames ---------- */
function screensFor(project: Project): { key: string; caption: string; src?: string; node?: React.ReactNode }[] {
  const d = project.device;
  if (!d) return [];
  if (d.art) {
    return [
      { key: "main", caption: "Home", node: <ScreenArtwork art={d.art} /> },
      { key: "a", caption: "List view", node: <GenericScreen art={d.art} variant="a" kind={d.kind} /> },
      { key: "b", caption: "Detail view", node: <GenericScreen art={d.art} variant="b" kind={d.kind} /> },
    ];
  }
  const seen = new Set<string>();
  const out: { key: string; caption: string; src: string }[] = [];
  const add = (src: string, caption: string) => {
    if (seen.has(src) || src.includes("home-full")) return;
    seen.add(src);
    out.push({ key: src, src, caption });
  };
  d.slides?.forEach((s) => add(s, s.split("/").pop()!.replace(/\.\w+$/, "").replace(/^\w/, (c) => c.toUpperCase())));
  project.process.forEach((f) => f.shots?.forEach((s) => add(s.src, s.caption)));
  return out;
}

export function ScreensStrip({ project, onZoom }: { project: Project; onZoom: (s: Shot) => void }) {
  const d = project.device;
  const items = screensFor(project);
  if (!d || !items.length) return null;
  // repeat until the strip is long enough to loop seamlessly
  let row = items;
  while (row.length < 6) row = [...row, ...items];
  const loop = [...row, ...row];
  const phone = d.kind === "phone";

  return (
    <div className="marquee relative -mx-5 mt-8 overflow-hidden py-6 md:-mx-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee-track flex w-max items-end gap-10 md:gap-14" style={{ animationDuration: `${row.length * 6}s` }}>
        {loop.map((it, i) => (
          <button
            key={i}
            type="button"
            aria-hidden={i >= row.length}
            tabIndex={i >= row.length || !it.src ? -1 : 0}
            onClick={() => it.src && onZoom({ src: it.src, caption: it.caption })}
            className={`group shrink-0 text-left ${it.src ? "cursor-zoom-in" : "cursor-default"}`}
          >
            <div className={`flex items-end justify-center ${phone ? "h-[340px] md:h-[420px]" : "h-[240px] w-[380px] md:h-[300px] md:w-[480px]"} transition-transform duration-500 group-hover:-translate-y-2`}>
              <Device device={d} alt={`${project.title} — ${it.caption}`} fixed content={it.src ? <img src={it.src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover object-top" /> : it.node} />
            </div>
            <p className="mt-4 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-mute">{it.caption}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- the design flow as a tower of building blocks ---------- */
type Block =
  | { kind: "ideology"; label: string }
  | { kind: "personas"; label: string }
  | { kind: "wireframes"; label: string; f?: ProcessFolder }
  | { kind: "folder"; label: string; f: ProcessFolder };

function blocksFor(project: Project): Block[] {
  const wf = project.process.find((f) => /wireframe/i.test(f.stage));
  return [
    { kind: "ideology", label: "Ideology" },
    { kind: "personas", label: "Personas" },
    { kind: "wireframes", label: "Wireframes", f: wf },
    ...project.process.filter((f) => f !== wf).map((f) => ({ kind: "folder" as const, label: f.stage, f })),
  ];
}

function tagFor(bl: Block, i: number, top: number) {
  if (i === top) return "System";
  if (bl.kind === "ideology") return "Foundation";
  if (bl.kind === "personas") return "Research";
  if (bl.kind === "wireframes") return "Structure";
  return bl.f.tokens ? "System" : bl.f.shots ? "Build" : "Process";
}

/** A tiny preview for each block face. */
function Thumb({ bl, project, extra }: { bl: Block; project: Project; extra?: CaseExtra }) {
  if (bl.kind === "ideology") return <span className="font-display text-[34px] font-bold leading-none text-accent">“</span>;
  if (bl.kind === "personas")
    return (
      <span className="flex -space-x-2">
        {(extra?.personas ?? []).map((p, i) => (
          <span key={p.name} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-display text-[13px] font-bold ${i ? "bg-ink text-ivory" : "bg-accent text-ivory"}`}>{p.name[0]}</span>
        ))}
      </span>
    );
  if (bl.kind === "wireframes" && extra?.wireShots?.[0])
    return <img src={extra.wireShots[1]?.src ?? extra.wireShots[0].src} alt="" className="h-[92%] rounded-[3px] border border-ink/15 bg-white object-cover" />;
  if (bl.kind === "wireframes" && project.device)
    return <span className={project.device.kind === "phone" ? "h-[88%] aspect-[9/19.5] overflow-hidden rounded-[4px] border border-ink/20" : "aspect-[16/10] w-[86%] overflow-hidden rounded-[3px] border border-ink/20"}><Wireframe kind={project.device.kind} layout={0} /></span>;
  const f = bl.kind === "folder" ? bl.f : bl.f;
  if (f?.tokens)
    return (
      <span className="grid grid-cols-3 gap-1 p-1.5">
        {f.tokens.colors.slice(0, 6).map((c) => <span key={c.hex} className="h-4 w-4 rounded-full border border-black/10" style={{ background: c.hex }} />)}
      </span>
    );
  if (f?.shots?.[0]) return <img src={f.shots[0].src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />;
  if (project.device)
    return (
      <span className={project.device.kind === "phone" ? "flex h-[90%] justify-center" : "w-[80%]"}>
        <Device device={project.device} alt="" compact fixed />
      </span>
    );
  return null;
}

export function BuildTower({ project, onZoom }: { project: Project; onZoom: (s: Shot) => void }) {
  const blocks = blocksFor(project);
  const [sel, setSel] = useState(0);
  const extra = caseExtras[project.id];
  const b = blocks[sel];
  const top = blocks.length - 1;
  const tblocks: TBlock[] = blocks.map((bl, i) => ({
    key: bl.label,
    n: i + 1,
    title: bl.label,
    tag: tagFor(bl, i, top),
    thumb: <Thumb bl={bl} project={project} extra={extra} />,
    tone: i === top ? 4 : [0, 1, 2, 3][i % 4],
  }));

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
      {/* the tower — building blocks stacked from the ground up as it scrolls into view */}
      <div className="lg:col-span-6">
        <div className="flex flex-col items-center lg:sticky lg:top-24 lg:items-start">
          <BlockTower blocks={tblocks} active={sel} onPick={setSel} />
          <p className="mt-9 font-mono text-[12px] uppercase tracking-[0.12em] text-mute">Ideology at the base, design system on top — tap a block</p>
        </div>
      </div>

      {/* the open block */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: kEase }}
            className="rounded-[4px_22px_22px_22px] border border-line bg-paper p-6 md:p-8"
            role="tabpanel"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="display text-[clamp(26px,2.6vw,36px)] font-bold">{b.label}</h4>
              <span className="font-mono text-[12px] text-mute">Block {sel + 1} of {blocks.length}</span>
            </div>

            {b.kind === "ideology" && extra && (
              <>
                <p className="display mt-5 text-[clamp(20px,2vw,28px)] font-semibold leading-[1.15] text-ink">“{extra.idea}”</p>
                <ol className="mt-6 space-y-3">
                  {extra.principles.map((p, i) => (
                    <li key={p} className="flex gap-4 rounded-[14px] border border-line bg-ivory px-4 py-3 text-[16px]">
                      <span className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {p}
                    </li>
                  ))}
                </ol>
              </>
            )}

            {b.kind === "personas" && extra && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {extra.personas.map((p, i) => (
                  <div key={p.name} className="rounded-[18px] border border-line bg-ivory p-5">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-[20px] font-bold ${i ? "bg-ink text-ivory" : "bg-accent text-ivory"}`}>{p.name[0]}</span>
                      <div>
                        <p className="font-display text-[19px] font-semibold leading-tight">{p.name}, {p.age}</p>
                        <p className="text-[13px] text-mute">{p.role}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-[15px] italic text-ink/80">“{p.quote}”</p>
                    <dl className="mt-4 space-y-2 text-[14px]">
                      <div><dt className="label !text-accent">Goal</dt><dd className="mt-0.5">{p.goal}</dd></div>
                      <div><dt className="label">Frustration</dt><dd className="mt-0.5">{p.pain}</dd></div>
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {b.kind === "wireframes" && (
              <>
                <p className="mt-3 max-w-[64ch] text-[17px] text-ink/80">{b.f?.note ?? extra?.wireframes}</p>
                {extra?.wireShots ? (
                  <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {extra.wireShots.map((w) => (
                      <button key={w.src} type="button" onClick={() => onZoom(w)} className="group text-left">
                        <span className="block overflow-hidden rounded-[12px] border border-ink/15 bg-white shadow-[0_14px_24px_-20px_rgba(31,36,41,.5)] transition-transform duration-500 group-hover:-translate-y-1">
                          <img src={w.src} alt={`Initial design — ${w.caption}`} loading="lazy" className="aspect-[86/186] w-full object-cover" />
                        </span>
                        <span className="mt-1.5 block text-[12px] leading-tight text-mute">{w.caption}</span>
                      </button>
                    ))}
                  </div>
                ) : project.device && (
                  <div className={`mt-6 grid items-end gap-4 ${project.device.kind === "phone" ? "grid-cols-3" : "grid-cols-2 gap-y-6"}`}>
                    {[0, 1, 2].map((l) => (
                      <div key={l} className={`flex justify-center ${project.device!.kind === "phone" ? "h-[260px] md:h-[300px]" : l === 0 ? "col-span-2 px-[12%]" : ""}`}>
                        <Device device={project.device!} alt={`Wireframe ${l + 1}`} fixed content={<Wireframe kind={project.device!.kind} layout={l} />} />
                      </div>
                    ))}
                  </div>
                )}
                {b.f && <FolderBody f={b.f} project={project} onZoom={onZoom} hideNote />}
              </>
            )}

            {b.kind === "folder" && <FolderBody f={b.f} project={project} onZoom={onZoom} />}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-dashed border-line pt-4">
              <button type="button" disabled={sel === 0} onClick={() => setSel((s) => s - 1)} className="font-mono text-[12px] uppercase tracking-[0.12em] text-mute transition-colors hover:text-ink disabled:opacity-30">
                ↓ Block below
              </button>
              <button type="button" disabled={sel === top} onClick={() => setSel((s) => s + 1)} className="font-mono text-[12px] uppercase tracking-[0.12em] text-mute transition-colors hover:text-ink disabled:opacity-30">
                Block above ↑
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function FolderBody({ f, project, onZoom, hideNote = false }: { f: ProcessFolder; project: Project; onZoom: (s: Shot) => void; hideNote?: boolean }) {
  return (
    <>
      {!hideNote && <p className="mt-3 max-w-[64ch] text-[17px] text-ink/80">{f.note}</p>}
      {f.points && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {f.points.map((p) => (
            <li key={p} className="rounded-full border border-line bg-ivory px-3.5 py-1.5 text-[14px]">{p}</li>
          ))}
        </ul>
      )}
      {f.tokens && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <p className="label">Colour</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {f.tokens.colors.map((c) => (
                <div key={c.name} className="w-[84px]">
                  <div className="h-14 rounded-[12px] border border-ink/10" style={{ background: c.hex }} />
                  <p className="mt-1.5 text-[13px] font-medium">{c.name}</p>
                  <p className="font-mono text-[12px] text-mute">{c.hex}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="label">Type</p>
            <ul className="mt-3 space-y-2">
              {f.tokens.fonts.map((t) => (
                <li key={t} className="rounded-[12px] border border-line bg-ivory px-4 py-3">
                  <span className="font-display text-[22px] font-semibold tracking-[-0.02em]">Aa</span>
                  <span className="ml-3 text-[14px] text-ink/70">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {f.shots && (
        <div className={`mt-6 grid gap-4 ${project.device?.kind === "phone" ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {f.shots.map((s) => (
            <button key={s.src} type="button" onClick={() => onZoom(s)} className="group text-left">
              <div className="overflow-hidden rounded-[14px] border border-line bg-ivory shadow-[0_20px_40px_-28px_rgba(31,36,41,.5)]">
                <img src={s.src} alt={`${project.title} — ${s.caption}`} loading="lazy" className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] ${project.device?.kind === "phone" ? "aspect-[9/19.5]" : "aspect-[16/10]"}`} />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[13px] text-mute">
                {s.caption} <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
              </p>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
