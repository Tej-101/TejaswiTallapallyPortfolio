import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "../lib/scroll";
import { MorphBlob } from "./MorphBlob";
import { site, socials } from "../data/content";
import { CoffeeClink } from "./CoffeeClink";
import { WavyText } from "./Doodles";
import { Magnetic } from "./Magnetic";
import { FadeUp, RevealText } from "./Reveal";

/** The coffee slowly cools while you stay on the page. */
const COOL_SECONDS = 75;
function CoolingCoffee() {
  const [poured] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const warmth = Math.max(0, 1 - (now - poured) / 1000 / COOL_SECONDS);
  return (
    <div className="relative">
      <CoffeeClink warmth={warmth} className="w-[min(78vw,320px)] md:w-[min(36vw,460px)]" />
    </div>
  );
}

/** Letters roll up on hover. */
function RollText({ text }: { text: string }) {
  return (
    <span className="relative inline-flex overflow-hidden" aria-hidden>
      {text.split("").map((ch, i) => (
        <span key={i} className="relative inline-block">
          <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full" style={{ transitionDelay: `${i * 14}ms` }}>
            {ch}
          </span>
          <span
            className="absolute left-0 top-full block text-accent transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 14}ms` }}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

function LocalTime() {
  const fmt = () => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timezone }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20_000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} in Boston</span>;
}

export function Contact() {
  const links = socials.filter((s) => s.url);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // the dark desk mat opens out of a rounded card as it rises into view
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  const inset = useTransform(enter, [0, 1], [7, 0]);
  const radius = useTransform(enter, [0, 1], [56, 0]);
  const clip = useTransform([inset, radius] as const, ([i, r]: number[]) => `inset(0% ${i}% 0% ${i}% round ${r}px ${r}px 0 0)`);
  // the big name slides across as you reach the end of the page
  const { scrollYProgress: tail } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const nameX = useTransform(tail, [0.3, 1], ["18%", "-4%"]);
  const blobY = useTransform(tail, [0, 1], ["-10%", "25%"]);

  return (
    <motion.section
      ref={ref}
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-ink px-5 pb-6 pt-28 text-ivory md:px-8 md:pt-40"
      style={reduce ? undefined : { clipPath: clip }}
    >
      {/* drifting, morphing shapes behind the sign-off */}
      <motion.div aria-hidden className="pointer-events-none absolute -right-[10vw] top-[4%] w-[46vw] max-w-[680px] opacity-[0.07]" style={{ y: blobY }}>
        <MorphBlob speed={8} />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none absolute -left-[14vw] top-[38%] w-[40vw] max-w-[560px] opacity-60" style={{ y: blobY }}>
        <MorphBlob speed={10} offset={1.7} color="var(--color-accent)" outlineOnly progress={tail} />
      </motion.div>
      <p className="label !text-ivory/50">Say hello</p>
      <div className="mt-6 grid items-center gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <RevealText as="h2" text={"Let\u2019s design something\nthat just works."} className="display text-[clamp(32px,4.2vw,66px)] font-bold" />
          <FadeUp delay={0.2} className="mt-5 max-w-[40ch] text-[17px] text-ivory/60 md:text-[19px]">
            <p>Open to UX, product and design-engineer roles. I reply faster than this coffee cools.</p>
          </FadeUp>
        </div>
        <div className="relative flex justify-center md:col-span-5 md:justify-end">
          <CoolingCoffee />
        </div>
      </div>

      <FadeUp delay={0.3} className="mt-14 md:mt-20">
        <WavyText text="my vision is a lens — let’s explore new horizons" size={19} className="mb-1 block w-[320px] text-[#95BBEA] md:w-[460px]" />
        <div className="flex flex-col gap-4 border-y border-ivory/15 py-5 md:flex-row md:items-center md:justify-between md:py-6">
          <a
            href={`mailto:${site.email}`}
            data-cursor="Say hi"
            className="group relative w-fit font-display text-[clamp(20px,2.4vw,34px)] font-semibold leading-[1.05] tracking-[-0.02em]"
            aria-label={`Email ${site.email}`}
          >
            <RollText text={site.email} />
            <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
          </a>
          <Magnetic strength={0.4}>
            <a
             
              href={`mailto:${site.email}?subject=${encodeURIComponent("Hello Tejaswi!")}`}
              className="group relative flex h-12 w-fit items-center gap-2 overflow-hidden rounded-full border border-ivory/20 px-5 font-mono text-[12px] uppercase tracking-[0.12em] transition-colors duration-300 hover:border-accent"
            >
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-accent transition-transform duration-300 ease-out group-hover:scale-y-100" />
              <Mail size={15} className="relative" />
              <span className="relative">Mail me</span>
              <ArrowUpRight size={14} className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </div>
      </FadeUp>

      <ul className="mt-2">
        {links.map((s, i) => (
          <motion.li
            key={s.label}
            className="border-b border-ivory/15"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 * i }}
          >
            <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4 md:py-5">
              <span className="font-display text-[22px] font-semibold tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3 md:text-[28px]">
                {s.label}
              </span>
              <span className="flex items-center gap-4">
                <span className="hidden font-mono text-[12px] text-ivory/50 sm:inline">{s.handle}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRight size={16} />
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      <footer className="mt-24 flex flex-col gap-6 md:mt-32 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-ivory/50">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {site.location} · <LocalTime />
          </p>
          <p className="normal-case tracking-[0.04em]">Built to WCAG 2.2 AA · keyboard &amp; screen-reader tested</p>
        </div>
        <p className="font-display text-[22px] font-medium tracking-[-0.02em] text-ivory/70">Made at my desk in Boston — curious by nature, careful by design.</p>
        <Magnetic>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
              document.getElementById("home")?.focus?.({ preventScroll: true });
            }}
            className="group flex h-14 items-center gap-3 rounded-full bg-ivory pl-5 pr-2 text-ink"
            aria-label="Back to top"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.14em]">Back to top</span>
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-ink text-ivory">
              <ArrowUp size={16} className="transition-transform duration-500 group-hover:-translate-y-1" />
            </span>
          </a>
        </Magnetic>
      </footer>

      <motion.p
        aria-hidden
        className="display pointer-events-none mt-10 select-none whitespace-nowrap text-[16vw] font-extrabold leading-[0.75] text-ivory/[0.07]"
        style={reduce ? undefined : { x: nameX }}
      >
        {"Tejaswi".split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={reduce ? false : { y: "60%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
          >
            {ch}
          </motion.span>
        ))}
        <span className="text-accent/40">.</span>
      </motion.p>
    </motion.section>
  );
}
