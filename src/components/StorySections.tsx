import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import type { Project } from "../data/content";
import { site } from "../data/content";
import type { Story } from "../data/caseStudy";
import { Device } from "./Device";

const kEase = [0.21, 1, 0.34, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Section header: small uppercase label, a big headline and an optional line under it. */
export function StoryHead({ label, headline, sub }: { label: string; headline: string; sub?: string }) {
  return (
    <div>
      <motion.span aria-hidden className="block h-px origin-left bg-ink/20" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: kEase }} />
      <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.16em] text-accent">{label}</p>
      <h3 className="display mt-3 max-w-[22ch] text-[clamp(26px,3vw,42px)] font-bold leading-[1.02] tracking-[-0.02em]">{headline}</h3>
      {sub && <p className="mt-4 max-w-[60ch] text-[18px] text-ink/70">{sub}</p>}
    </div>
  );
}

const lift = "transition-[transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(.21,1,.34,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-28px_rgba(31,36,41,.45)]";

/* ---------- intro ---------- */
export function Intro({ project, story }: { project: Project; story: Story }) {
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="md:col-span-8">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-mute">{project.category} · {project.status}</p>
        <p className="display mt-4 text-[clamp(24px,2.6vw,36px)] font-bold leading-[1.05] tracking-[-0.02em]">{story.tagline}</p>
        <span className="mt-5 inline-flex rounded-full bg-accent/10 px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-accent">{story.motto}</span>
        <div className="mt-6 max-w-[62ch] space-y-3 text-[18px] text-ink/80">
          {project.overview.map((p, i) => <p key={i}>{p}</p>)}
          <p className="font-medium text-ink">{story.led}</p>
        </div>
      </div>
      <div className="md:col-span-4">
        <p className="label">Tools used</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em]">{t}</li>
          ))}
        </ul>
        <dl className="mt-8 space-y-4 text-[15px]">
          <div><dt className="label">Role</dt><dd className="mt-1 font-medium">{project.role}</dd></div>
          <div><dt className="label">Status</dt><dd className="mt-1 font-medium">{project.status}</dd></div>
        </dl>
      </div>
    </div>
  );
}

/* ---------- the problem: four numbered pain points ---------- */
export function Problem({ story }: { story: Story }) {
  const p = story.problem;
  return (
    <>
      <StoryHead label="The problem" headline={p.headline} sub={p.sub} />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {p.points.map((x, i) => (
          <motion.li key={x.t} className={`rounded-[20px] border border-line bg-paper p-5 ${lift}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: kEase, delay: i * 0.08 }}>
            <span className="font-mono text-[12px] text-accent">{pad(i + 1)}</span>
            <p className="display mt-6 text-[21px] font-semibold leading-tight tracking-[-0.02em]">{x.t}</p>
            <p className="mt-2 text-[15px] text-ink/70">{x.d}</p>
          </motion.li>
        ))}
      </ol>
    </>
  );
}

/* ---------- why it matters: today's chain, and what it costs ---------- */
export function Cost({ story }: { story: Story }) {
  const c = story.cost;
  return (
    <>
      <StoryHead label="Why it matters" headline={c.headline} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label">How it goes today</p>
          <ol className="mt-4 flex flex-col gap-2 md:flex-row md:items-stretch">
            {c.chain.map((step, i) => (
              <li key={step} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
                <motion.span
                  className={`flex min-h-[78px] w-full items-center rounded-[16px] border px-4 py-3 text-[15px] font-medium leading-snug ${i === c.chain.length - 1 ? "border-ink bg-ink text-ivory" : "border-line bg-paper"}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, ease: kEase, delay: i * 0.15 }}
                >
                  {step}
                </motion.span>
                {i < c.chain.length - 1 && <ArrowRight aria-hidden size={16} className="shrink-0 rotate-90 text-mute md:rotate-0" />}
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5">
          <p className="label">What it costs</p>
          <ul className="mt-4 space-y-3">
            {c.costs.map((x) => (
              <li key={x.t} className="rounded-[16px] border border-line bg-paper px-5 py-4">
                <p className="font-semibold">{x.t}</p>
                <p className="mt-1 text-[15px] text-ink/70">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/* ---------- the shift: one strong statement on a dark band ---------- */
export function Shift({ story }: { story: Story }) {
  return (
    <motion.div className="overflow-hidden rounded-[28px] bg-ink px-6 py-12 text-ivory md:px-14 md:py-16" initial={{ clipPath: "inset(12% 6% 12% 6% round 28px)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.1, ease: kEase }}>
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#95BBEA]">The shift</p>
      <p className="display mt-4 max-w-[20ch] text-[clamp(26px,3.2vw,46px)] font-bold leading-[1.02] tracking-[-0.02em]">{story.shift.headline}</p>
      <p className="mt-6 max-w-[62ch] text-[18px] text-ivory/75">{story.shift.body}</p>
    </motion.div>
  );
}

/* ---------- how it works: numbered steps on a line ---------- */
export function How({ story }: { story: Story }) {
  const h = story.how;
  return (
    <>
      <StoryHead label="How it works" headline={h.headline} />
      <ol className="relative mt-12 grid gap-6 md:gap-4" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(120px, 100%), 1fr))` }}>
        <span aria-hidden className="absolute left-0 right-0 top-[19px] hidden h-px bg-ink/15 md:block" />
        {h.steps.map((s, i) => (
          <motion.li key={s.t} className="relative" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7, ease: kEase, delay: i * 0.1 }}>
            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-ivory font-mono text-[13px] text-accent">{i + 1}</span>
            <p className="display mt-4 text-[22px] font-semibold tracking-[-0.02em]">{s.t}</p>
            <p className="mt-1.5 max-w-[24ch] text-[15px] text-ink/70">{s.d}</p>
          </motion.li>
        ))}
      </ol>
      {h.note && <p className="mt-10 max-w-[70ch] border-l-2 border-accent pl-4 text-[15px] text-ink/70">{h.note}</p>}
    </>
  );
}

/* ---------- what it delivers: four numbered items ---------- */
export function Deliver({ story }: { story: Story }) {
  const d = story.deliver;
  return (
    <>
      <StoryHead label="What it delivers" headline={d.headline} />
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {d.items.map((x, i) => (
          <li key={x.t} className={`flex gap-5 rounded-[20px] border border-line bg-paper p-6 ${lift}`}>
            <span className="display text-[34px] font-bold leading-none text-accent/80">{pad(i + 1)}</span>
            <span>
              <span className="display block text-[21px] font-semibold tracking-[-0.02em]">{x.t}</span>
              <span className="mt-1.5 block text-[15px] text-ink/70">{x.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- a walkthrough: three steps with a screen ---------- */
export function Walk({ project, story, onZoom }: { project: Project; story: Story; onZoom: (s: { src: string; caption: string }) => void }) {
  const w = story.walk;
  const shot = project.device?.slides?.[0] ?? project.process.flatMap((f) => f.shots ?? [])[0]?.src;
  return (
    <>
      <StoryHead label="A walkthrough" headline={w.headline} />
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
        <ol className={`space-y-4 ${shot ? "lg:col-span-6" : "lg:col-span-12 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0"}`}>
          {w.steps.map((s, i) => (
            <li key={s.t} className="flex gap-4 rounded-[18px] border border-line bg-paper p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[12px] text-ivory">{i + 1}</span>
              <span>
                <span className="block font-semibold">{s.t}</span>
                <span className="mt-1 block text-[15px] text-ink/70">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
        {shot && (
          <button type="button" onClick={() => onZoom({ src: shot, caption: project.title })} className="group lg:col-span-6">
            {project.device?.kind === "phone" ? (
              <span className="grid-paper flex h-[clamp(420px,46vw,560px)] items-center justify-center rounded-[18px] border border-line py-6">
                <Device device={project.device} alt={`${project.title} screen`} fixed />
              </span>
            ) : (
            <span className="block overflow-hidden rounded-[18px] border border-line shadow-[0_30px_50px_-34px_rgba(31,36,41,.5)]">
              <img src={shot} alt={`${project.title} screen`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
            </span>
            )}
            <span className="mt-2 block text-left text-[13px] text-mute">{project.title} — tap to enlarge</span>
          </button>
        )}
      </div>
    </>
  );
}

/* ---------- why it works: four design decisions ---------- */
export function Trust({ story }: { story: Story }) {
  const t = story.trust;
  return (
    <>
      <StoryHead label="Why it works" headline={t.headline} />
      <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {t.items.map((x) => (
          <li key={x.t} className="border-t border-line pt-5">
            <p className="display text-[22px] font-semibold tracking-[-0.02em]">{x.t}</p>
            <p className="mt-1.5 text-[15px] text-ink/70">{x.d}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- the payoff: before → after ---------- */
export function Payoff({ story }: { story: Story }) {
  const p = story.payoff;
  return (
    <div className="rounded-[28px] border border-line bg-paper px-6 py-12 md:px-14 md:py-16">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent">The payoff</p>
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
        <span className="display text-[clamp(24px,3.2vw,44px)] font-bold leading-none tracking-[-0.02em] text-ink/35 line-through decoration-2">{p.before}</span>
        <motion.span aria-hidden className="text-accent" initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: kEase }}>
          <ArrowRight size={44} strokeWidth={1.6} />
        </motion.span>
        <span className="display text-[clamp(24px,3.2vw,44px)] font-bold leading-none tracking-[-0.02em]">{p.after}</span>
      </div>
      <p className="mt-6 max-w-[62ch] text-[18px] text-ink/75">{p.body}</p>
    </div>
  );
}

/* ---------- credit & role ---------- */
export function Credits({ story }: { story: Story }) {
  return (
    <>
      <StoryHead label="Credit & role" headline="Who shaped it." />
      <dl className="mt-8 divide-y divide-line border-y border-line">
        {story.credits.map((c) => (
          <div key={c.role} className="grid gap-1 py-5 md:grid-cols-12 md:gap-6">
            <dt className="label md:col-span-4 md:pt-1">{c.role}</dt>
            <dd className="text-[17px] md:col-span-8">{c.who}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/* ---------- let's talk + next case study ---------- */
export function Talk({ next, onNext }: { next?: Project; onNext?: () => void }) {
  return (
    <div className="grid gap-8 rounded-[28px] border border-[#C6D9F1] bg-[#E6EEF9] px-6 py-12 text-ink md:grid-cols-12 md:px-14 md:py-16">
      <div className="md:col-span-7">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-accent">Let's talk</p>
        <p className="display mt-4 text-[clamp(26px,3vw,42px)] font-bold leading-[1.02] tracking-[-0.02em]">Have a problem worth designing for?</p>
        <p className="mt-4 max-w-[48ch] text-[17px] text-ink/70">I'm a designer and developer who sketches, designs and builds. Happy to chat about roles, projects or ideas.</p>
        <a href={`mailto:${site.email}`} className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 font-medium text-ivory">
          Mail me
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ivory transition-transform duration-500 group-hover:rotate-12"><Mail size={15} /></span>
        </a>
      </div>
      {next && onNext && (
        <button type="button" onClick={onNext} className="group flex flex-col justify-between rounded-[22px] border border-[#C6D9F1] bg-paper p-6 text-left transition-colors hover:bg-ivory md:col-span-5">
          <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-mute">Next case study</span>
          <span className="mt-8 flex items-end justify-between gap-4">
            <span>
              <span className="display block text-[clamp(24px,2.4vw,32px)] font-bold leading-none tracking-[-0.02em]">{next.title}</span>
              <span className="mt-2 block text-[14px] text-ink/60">{next.category}</span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-ivory transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent"><ArrowUpRight size={20} /></span>
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------- live prototype: the Figma prototype, clickable right in the page ---------- */
export function Prototype({ project }: { project: Project }) {
  const link = project.prototype?.trim();
  if (!link) return null;
  const embed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(link)}`;
  const phone = project.device?.kind === "phone";
  return (
    <>
      <StoryHead label="Live prototype" headline="Try it yourself." sub="This is the real Figma prototype — click through it right here." />
      <div className="grid-paper mt-8 flex justify-center rounded-[24px] border border-line p-4 md:p-8">
        <iframe
          title={`${project.title} — Figma prototype`}
          src={embed}
          loading="lazy"
          allowFullScreen
          className={`w-full rounded-[16px] border border-ink/10 bg-paper shadow-[0_30px_50px_-34px_rgba(31,36,41,.5)] ${phone ? "h-[min(78vh,760px)] max-w-[520px]" : "aspect-[16/10] max-h-[78vh]"}`}
        />
      </div>
      <a href={link} target="_blank" rel="noreferrer" className="group mt-5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-ink">
        Open in Figma <ArrowUpRight size={13} className="transition-transform group-hover:rotate-45" />
      </a>
    </>
  );
}
