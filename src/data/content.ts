import type { ScreenArt } from "../components/Screens";
/* ==========================================================================
   ALL SITE CONTENT LIVES HERE.
   - To use a real photo, drop it in /public/images and set `src: "images/name.jpg"`.
     Leave `src` empty to show the generated artwork instead.
   - Anything marked TODO is a placeholder for you to fill in.
   ========================================================================== */

export type ArtVariant =
  | "portrait"
  | "orbit"
  | "grid"
  | "arch"
  | "stripes"
  | "type"
  | "waves"
  | "blocks"
  | "bloom"
  | "signal"
  | "paw"
  | "pawsSnap"
  | "tastySnap"
  | "siplySnap"
  | "eduquestSnap"
  | "budgetSnap"
  | "systemSnap";

export type Visual = {
  src?: string; // e.g. "images/portrait.jpg" — real photos show in black & white until hovered
  alt: string;
  art: ArtVariant;
  tone: string; // background tone for the generated artwork
  focus?: string; // CSS object-position for the crop, e.g. "70% 60%"
};

export type TimelineItem = { when: string; what: string; where: string; detail?: string };

export type Chapter = {
  id: string;
  index: string; // "00", "01"…
  caption: string; // handwritten-style label on the floating photo
  title: string;
  teaser: string;
  paragraphs: string[];
  timeline?: TimelineItem[];
  link?: { label: string; href: string };
  tags?: string[];
  perks?: { title: string; note: string }[]; // "what I bring" sticky notes
  visual: Visual;
};

export const site = {
  name: "Tejaswi Tallapally",
  shortName: "Tejaswi",
  role: "Designer & Developer",
  location: "Boston, MA",
  /** "Currently on my desk" sticky note in the hero — edit these anytime. */
  currently: ["Preparing for CPACC", "Building Hearth"],
  timezone: "America/New_York",
  email: "tejaswitallapally27@gmail.com",
  intro:
    "Accessibility-first product design, built in React. I turn ideas into calm, usable experiences — currently engineering at Target.",
};

/* Each chapter = one floating photograph in the hero. */
export const chapters: Chapter[] = [
  {
    id: "hello",
    index: "00",
    caption: "hello!",
    title: "Nice to meet you.",
    teaser: "Who I am, in a few lines.",
    paragraphs: [
      "I'm Tejaswi — a UX designer and developer based in Boston.",
      "I design experiences in Figma and then build them in code, so the idea that gets tested is the idea that gets shipped. Nothing lost in hand-off.",
    ],
    visual: { src: "images/hello-960.jpg", alt: "Portrait of Tejaswi smiling by the sea", art: "portrait", tone: "#DCE8F8", focus: "50% 35%" },
  },
  {
    id: "think",
    index: "01",
    caption: "how I think",
    title: "How I think",
    teaser: "People first, pixels second.",
    paragraphs: [
      "I start with people, not screens. What are they trying to do — and what keeps getting in their way?",
      "I treat AI as a collaborator throughout my process: for research, ideation and building. It lets me test more ideas, faster, and keep my energy for the details that make something feel right.",
      "I prefer calm and clear over clever. If an interface needs explaining, it probably needs redesigning.",
    ],
    perks: [
      { title: "Pixel-picky", note: "I spot the 2px wobble and the clunky hover state before anyone files a ticket." },
      { title: "Self-starter", note: "Hand me a fuzzy brief. I come back with priorities, a plan and something shipped." },
      { title: "Fluent in design and code", note: "I speak Figma and React, so designers and engineers both get a translator." },
      { title: "Forever curious", note: "Stuck? I sketch it, test it, ask why, and pick up the new tool that fixes it." },
    ],
    visual: { src: "images/trees-960.jpg", alt: "Tejaswi looking up at autumn trees on a forest trail", art: "orbit", tone: "#DCE8F8", focus: "58% 55%" },
  },
  {
    id: "education",
    index: "02",
    caption: "graduation day!",
    title: "Education",
    teaser: "Information systems, two continents.",
    paragraphs: [
      "My studies sit right where people, business and technology meet — which is exactly where I like to work.",
    ],
    timeline: [
      { when: "May 2025", what: "MS, Information Systems", where: "Northeastern University · Boston" },
      { when: "June 2021", what: "B.Tech, Information Technology", where: "GNITS · Hyderabad" },
    ],
    visual: {
      src: "images/graduation-960.jpg",
      alt: "Tejaswi in a graduation cap and gown beside white azaleas",
      art: "grid",
      tone: "#DCE8F8",
      focus: "72% 62%",
    },
  },
  {
    id: "background",
    index: "03",
    caption: "my roots",
    title: "My background",
    teaser: "A big family and a business start.",
    paragraphs: [
      "I'm an old-school millennial who grew up in a big family — different generations and very different personalities, all under one roof.",
      "That taught me early that everyone sees the world differently. It's why I design for real people with real habits, not an imaginary average user.",
      "I started out building tools and dashboards for a business team, so I always ask what a product needs to achieve, not only how it looks.",
    ],
    visual: { src: "images/childhood-960.jpg", alt: "Childhood photo of Tejaswi as a toddler", art: "arch", tone: "#DCE8F8", focus: "50% 40%" },
  },
  {
    id: "experience",
    index: "04",
    caption: "work so far",
    title: "Experience",
    teaser: "Target, Optum and the teams before.",
    paragraphs: ["Five years across retail, healthcare and AI products — designing interfaces and building the systems behind them."],
    timeline: [
      {
        when: "Sep 2025 – Present",
        what: "Java Full Stack Developer",
        where: "Target · New York, NY / Remote",
        detail: "Spring Boot microservices for order fulfilment at 500K+ daily orders. Kafka and Redis work cut processing time 40% and database load 35%; CI/CD went from 2-day to 4-hour releases.",
      },
      {
        when: "Jun 2024 – Aug 2025",
        what: "Software Engineer – Java",
        where: "Optum – UnitedHealth Group · Boston, MA",
        detail: "Claims and member-eligibility services supporting 200K+ daily claims. Tuned queries to cut lookup time 45% and resolved 30+ production incidents.",
      },
      {
        when: "Jun 2021 – Jun 2023",
        what: "Software Engineer (UI/UX focus)",
        where: "Quantana · Hyderabad, India",
        detail: "Built 40+ reusable React and TypeScript components and AI speech-learning workflows; user feedback and A/B tests cut task drop-off 22%.",
      },
      {
        when: "Jun 2020 – May 2021",
        what: "Associate Product Engineer",
        where: "Synergy Coatings · Hyderabad, India",
        detail: "Python and React automation tools handling 1,200+ records a day, plus dashboards that helped grow new clients 15%.",
      },
    ],
    visual: { src: "images/northeastern-960.jpg", alt: "Tejaswi in front of Northeastern University, black and white", art: "stripes", tone: "#DCE8F8", focus: "65% 55%" },
  },
  {
    id: "writing",
    index: "05",
    caption: "things I love",
    title: "Things I love to do",
    teaser: "Making things, and a cosy night in.",
    paragraphs: [
      "Away from the screen I'm usually making something with my hands — crafts, painting, doodling, murals and a bit of stitching.",
      "And when I'm winding down, it's party pops, games, and comfy music or a movie night.",
    ],
    tags: ["Crafts", "Painting", "Doodling", "Murals", "Stitching", "Party pop", "Games", "Comfy music", "Movie nights"],
    visual: { src: "images/flowers-960.jpg", alt: "Tejaswi holding a bouquet in a field of flowers", art: "type", tone: "#DCE8F8", focus: "68% 58%" },
  },
];

/* A small photo used as a sticker near the contact section. */
export const contactPhoto: Visual = {
  src: "images/coneflowers-480.jpg",
  alt: "Pink coneflowers photographed at dusk",
  art: "bloom",
  tone: "#DCE8F8",
  focus: "50% 55%",
};

/* Hero garland (Frame 19): the polaroids hang in order on one sagging string.
   A string is y = low - k·(x - mid)², in percent of the hero (x across, y down). */
export type GarlandString = { low: number; mid: number; k: number };
export const garland = {
  desktop: {
    strings: [{ low: 32, mid: 55, k: 0.0085 }] as GarlandString[],
    width: 11.5, // vw
    rows: [["hello", "think", "education", "background", "experience", "writing"]],
    centres: [[8.5, 24.5, 40.5, 56.5, 72.5, 88.5]],
  },
  mobile: {
    strings: [
      { low: 17, mid: 50, k: 0.0052 },
      { low: 38, mid: 50, k: 0.0052 },
    ] as GarlandString[],
    width: 25,
    rows: [["hello", "think", "education"], ["background", "experience", "writing"]],
    centres: [[17, 50, 83], [17, 50, 83]],
  },
};
export const stringY = (g: GarlandString, x: number) => g.low - g.k * (x - g.mid) ** 2;

/* Per-photo feel: photo ratio and a small resting swing (deg). */
export const heroLayout: Record<string, { ratio: string; rot: number }> = {
  hello: { ratio: "1/1", rot: -3 },
  think: { ratio: "1/1", rot: 2.5 },
  education: { ratio: "1/1", rot: -1.5 },
  background: { ratio: "1/1", rot: 3 },
  experience: { ratio: "1/1", rot: -2 },
  writing: { ratio: "1/1", rot: 2 },
};

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    line: "Understand the problem and the people.",
    detail: "Interviews, observation and stakeholder conversations to find what actually needs solving.",
    outputs: ["User interviews", "Problem framing", "Journey maps"],
  },
  {
    n: "02",
    title: "Explore",
    line: "Research, brainstorm, and experiment.",
    detail: "Wide before narrow — references, sketches and quick AI-assisted experiments to test directions cheaply.",
    outputs: ["Competitive research", "Sketches", "Concept tests"],
  },
  {
    n: "03",
    title: "Design",
    line: "Build visual systems, wireframes, and interfaces.",
    detail: "Wireframes become interfaces, and repeated patterns become a design system that keeps everything consistent.",
    outputs: ["Wireframes", "Design systems", "Prototypes"],
  },
  {
    n: "04",
    title: "Develop",
    line: "Turn concepts into functional digital experiences.",
    detail: "Accessible, responsive React components that match the design — built quickly with AI coding tools.",
    outputs: ["React + TypeScript", "Responsive UI", "APIs & data"],
  },
  {
    n: "05",
    title: "Refine",
    line: "Test, iterate, optimize, and polish.",
    detail: "A/B tests, usability feedback and performance passes until the experience feels effortless.",
    outputs: ["A/B testing", "Usability testing", "Polish"],
  },
];

export const skillGroups = [
  {
    name: "Design",
    note: "Where every idea takes shape.",
    skills: [
      { name: "Figma", desc: "Flows, components, auto-layout and interactive prototypes." },
      { name: "UI/UX Design", desc: "Interfaces grounded in user needs and clear hierarchy." },
      { name: "Prototyping", desc: "Clickable prototypes to test ideas before building." },
      { name: "Design Systems", desc: "Tokens and reusable components that scale." },
      { name: "Wireframing", desc: "Low-fidelity structure, fast and easy to change." },
      { name: "User Research", desc: "Interviews and testing that inform decisions." },
      { name: "A/B Testing", desc: "Comparing variants to learn what really works." },
    ],
  },
  {
    name: "Languages",
    note: "What I write in.",
    skills: [
      { name: "Java 17", desc: "" },
      { name: "Python", desc: "" },
      { name: "JavaScript", desc: "" },
      { name: "TypeScript", desc: "" },
      { name: "SQL", desc: "" },
      { name: "HTML5", desc: "" },
      { name: "CSS3", desc: "" },
    ],
  },
  {
    name: "Frontend",
    note: "What people see and touch.",
    skills: [
      { name: "React", desc: "" },
      { name: "Material UI", desc: "" },
      { name: "Reusable UI components", desc: "" },
      { name: "Responsive web", desc: "" },
      { name: "Lottie", desc: "" },
      { name: "Tailwind CSS", desc: "" },
    ],
  },
  {
    name: "Backend",
    note: "What keeps it running.",
    skills: [
      { name: "Spring Boot", desc: "" },
      { name: "Spring Security", desc: "" },
      { name: "Node.js", desc: "" },
      { name: "Express.js", desc: "" },
      { name: "FastAPI", desc: "" },
      { name: "REST APIs", desc: "" },
      { name: "Microservices", desc: "" },
      { name: "OAuth 2.0", desc: "" },
      { name: "JWT", desc: "" },
    ],
  },
  {
    name: "Databases & messaging",
    note: "Where the data lives and moves.",
    skills: [
      { name: "PostgreSQL", desc: "" },
      { name: "Oracle", desc: "" },
      { name: "MongoDB", desc: "" },
      { name: "Redis", desc: "" },
      { name: "Kafka", desc: "" },
      { name: "pgvector", desc: "" },
    ],
  },
  {
    name: "Cloud & DevOps",
    note: "How it ships.",
    skills: [
      { name: "AWS", desc: "" },
      { name: "AWS EKS", desc: "" },
      { name: "AWS S3", desc: "" },
      { name: "AWS RDS", desc: "" },
      { name: "Azure", desc: "" },
      { name: "Docker", desc: "" },
      { name: "Kubernetes", desc: "" },
      { name: "Jenkins", desc: "" },
      { name: "CI/CD", desc: "" },
      { name: "Git", desc: "" },
    ],
  },
  {
    name: "Testing & practices",
    note: "How it stays reliable.",
    skills: [
      { name: "JUnit 5", desc: "" },
      { name: "Mockito", desc: "" },
      { name: "Jest", desc: "" },
      { name: "Automated testing", desc: "" },
      { name: "Debugging", desc: "" },
      { name: "Root-cause analysis", desc: "" },
      { name: "Agile / Scrum", desc: "" },
      { name: "Code reviews", desc: "" },
    ],
  },
  {
    name: "AI & data",
    note: "Where it gets smart.",
    skills: [
      { name: "LangGraph", desc: "" },
      { name: "LLM integration", desc: "" },
      { name: "Data processing", desc: "" },
      { name: "Power BI", desc: "" },
      { name: "Tableau", desc: "" },
    ],
  },
  {
    name: "Tools & workflow",
    note: "How I build faster.",
    skills: [
      { name: "GitHub", desc: "Version control and collaboration." },
      { name: "Vercel", desc: "Deploying and hosting front-end projects." },
      { name: "Cursor", desc: "AI-assisted coding." },
      { name: "GitHub Copilot", desc: "AI pair-programming in the editor." },
      { name: "AI design tools", desc: "Research, ideation and 3D assets with AI." },
    ],
  },
];

export type ProcessFolder = {
  stage: string;
  note: string;
  points?: string[];
  shots?: { src: string; caption: string }[];
  tokens?: { colors: { name: string; hex: string }[]; fonts: string[] };
};

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string; // TODO: add the year for each project
  description: string;
  role: string;
  tools: string[];
  highlights: string[];
  /** Case-study panel (opens when the project is clicked) */
  overview: string[];
  status: string;
  stack: string[];
  problem: string;
  solution: string;
  /** Folders on a line, from design process through to the design system */
  process: ProcessFolder[];
  /** Screenshots shown in the case study (paths in /public) */
  gallery?: { src: string; caption: string }[];
  url?: string; // TODO: add a case study / live link — the button only appears when set
  /** Show the preview inside a device frame; `screen` is a tall full-page screenshot that scrolls in it */
  device?: { kind: "laptop" | "phone"; bg: string; scroll?: string; slides?: string[]; art?: ScreenArt; locked?: boolean };
  /** Figma prototype link (the normal share link) — shown as a live, clickable embed in the case study */
  prototype?: string;
  visual: Visual;
};

export const projects: Project[] = [
  {
    id: "podium",
    title: "Podium",
    category: "AI · Speaking coach",
    year: "",
    description:
      "An AI speaking coach that helps teams practise meetings and presentations, with speech-to-text feedback and streaks that make practice a habit.",
    role: "Concept, UX & prototype",
    tools: ["LLM", "Speech-to-text", "Speech-to-speech"],
    highlights: ["Practise real meeting scenarios", "Instant speech feedback", "Streaks to build the habit"],
    overview: [
      "Podium helps people in organisations practise speaking up. The core moment is meeting an AI in the middle of a professional, mic'd meeting — not a cartoon lesson.",
      "Lessons cover meeting speaking, role-play conversations, and presenting & persuasion, on a streak-based learning path.",
    ],
    status: "Prototype",
    stack: ["LLM (fine-tuned open model)", "Speech-to-text", "Speech-to-speech", "Offline mode"],
    problem: "Many people freeze when speaking up in meetings or presenting, and there's rarely a safe place to practise.",
    solution: "An AI you meet in a realistic, mic'd meeting. Lessons cover meeting speaking, role-play conversations, and presenting & persuasion, on a streak-based path.",
    process: [
      { stage: "Concept", note: "Chose a professional meeting setting rather than a cartoon lesson style." , shots: [{ src: "images/podium/brief.jpg", caption: "Meeting brief" }] },
      { stage: "Learning path", note: "Lessons for meeting speaking, role-play conversations and presenting & persuasion, with streaks." , shots: [{ src: "images/podium/home.jpg", caption: "Your programme" }] },
      { stage: "Prototype", note: "A working prototype first, with speech-to-text and speech-to-speech voice." , shots: [{ src: "images/podium/meeting.jpg", caption: "In the meeting" }, { src: "images/podium/reply.jpg", caption: "Typing a reply" }, { src: "images/podium/debrief.jpg", caption: "Scored debrief" }] },
      { stage: "AI model", note: "Fine-tuning an open model, designed to run offline on any system." },
      { stage: "Design system", note: "A calm, professional palette and clear typography that feel at home in a work meeting." },
    ],
    device: { kind: "phone", slides: ["images/podium/home.jpg", "images/podium/brief.jpg", "images/podium/meeting.jpg", "images/podium/reply.jpg", "images/podium/debrief.jpg", "images/podium/feedback.jpg"], bg: "#DCE8F8" },
    prototype: "", // TODO(Tejaswi): paste the Figma prototype share link here
    visual: { alt: "Podium cover", art: "bloom", tone: "#DCE8F8" },
  },
  {
    id: "pawsandtails",
    title: "Paws&Tails",
    category: "Full-stack web app",
    year: "",
    description:
      "A pet-adoption web app that helps people find, meet and adopt their new companion — from a warm onboarding flow to secure accounts.",
    role: "Design & full-stack build",
    tools: ["React", "Node.js", "Express", "PostgreSQL"],
    highlights: ["Adopters, shelters & admins", "JWT auth with token rotation", "Live nationwide listings"],
    overview: [
      "Paws&Tails started from my own Figma onboarding screens, which I designed and built into a full adoption platform.",
      "It's now a full-stack platform: React on the front, an Express API with PostgreSQL behind it, and role-based dashboards for shelters and admins.",
    ],
    status: "Phased build",
    stack: ["React 19", "Vite", "Tailwind CSS 4", "React Router 7", "TanStack Query", "Node.js", "Express 5", "PostgreSQL 16", "JWT", "Zod", "Vitest", "MSW"],
    problem: "Adopting a rescue pet means juggling shelter websites, unclear application steps and no way to track where a request stands. Shelters also need a simple way to list pets and review requests.",
    solution: "One platform with three roles: adopters find pets (including live nationwide listings), apply and track every step; verified shelters list pets, review requests and run donation campaigns; admins manage everything.",
    process: [
      { stage: "Figma screens", note: "Started from my own Figma onboarding screens — watercolor sky blue, muted gold and warm cream.", shots: [{ src: "images/paws/signin.jpg", caption: "Sign in — onboarding style" }, { src: "images/paws/home.jpg", caption: "Home" }] },
      { stage: "Front-end", note: "Built the React front end from my Figma UI: home, adopt, pet details and donate.", shots: [{ src: "images/paws/pets.jpg", caption: "Adopt" }, { src: "images/paws/petdetail.jpg", caption: "Pet details" }, { src: "images/paws/donate.jpg", caption: "Donation campaigns" }] },
      { stage: "Auth & roles", note: "JWT access tokens in memory, rotating refresh tokens in httpOnly cookies, and role-based access for adopters, shelters and admins.", points: ["Public sign-up creates adopters only", "Shelters are verified by an admin", "Rate-limited auth"] },
      { stage: "Dashboards", note: "Shelter and admin dashboards to list pets, review adoption requests and run campaigns.", shots: [{ src: "images/paws/dashboard.jpg", caption: "Shelter overview" }, { src: "images/paws/requests.jpg", caption: "Adoption requests" }] },
      { stage: "Live listings", note: "Nationwide pets from RescueGroups.org, kept behind one server module so the provider can be swapped (Petfinder's API was shutting down)." },
      { stage: "Testing", note: "47 server integration tests against real Postgres and 21 front-end tests with Vitest, React Testing Library and MSW." },
      {
        stage: "Design system",
        note: "Tokens taken from the Figma onboarding screens: airy uppercase titles, soft cards and gold calls to action.",
        tokens: { colors: [{ name: "Sky", hex: "#6F9FC9" }, { name: "Sky light", hex: "#E6F0F8" }, { name: "Gold", hex: "#C3A134" }, { name: "Cream", hex: "#F1E8CB" }, { name: "Ink", hex: "#23262B" }], fonts: ["Josefin Sans", "Jost"] },
      },
    ],
    device: { kind: "laptop", slides: ["images/paws/home.jpg", "images/paws/pets.jpg", "images/paws/petdetail.jpg", "images/paws/donate.jpg", "images/paws/dashboard.jpg"], bg: "#DCE8F8" },
    visual: { src: "images/paws/cover.jpg", alt: "Screenshot of the Paws&Tails home page", art: "pawsSnap", tone: "#DCE8F8", focus: "50% 30%" },
  },
  {
    id: "eduquest",
    title: "EduQuest",
    category: "UI redesign",
    year: "",
    description: "A redesign of the EduQuest learning app that blends video-game energy with an interface real learners can actually use.",
    role: "UI design",
    tools: ["Figma", "Illustration"],
    highlights: ["Pixel headings & arrow cursor", "Neon accents on a purple base", "A game-style mascot"],
    overview: [
      "EduQuest is a UI redesign of a learning app, aiming for something Dribbble-worthy without becoming a full game.",
      "I kept the existing purple base and added high- and low-contrast neon colours, pixel headings, an arrow cursor and a video-game-style mascot.",
    ],
    status: "Redesign",
    stack: ["Figma", "Illustration"],
    problem: "The EduQuest learning app worked, but felt flat — nothing about it made learners want to come back.",
    solution: "A redesign that fuses video-game energy with a real, usable interface: pixel headings, neon accents on the purple base, an arrow cursor and a game-style mascot.",
    process: [
      { stage: "Audit", note: "Reviewed the existing Figma file (UIUX_FINAL) screen by screen." },
      { stage: "Direction", note: "Chose a game × real-world fusion that stays usable, not a full game." },
      { stage: "Screens", note: "Onboarding, home, navigation, courses, profile, settings, messages, roadmap, certificates, analytics, premium and payment.", shots: [{ src: "images/eduquest/login.jpg", caption: "Log in" }, { src: "images/eduquest/signup.jpg", caption: "Create your account" }, { src: "images/eduquest/home.jpg", caption: "Welcome, Questor — home" }] },
      { stage: "Mascot", note: "A modern video-game-style character based on the payment-success illustration." },
      {
        stage: "Design system",
        note: "Purple base with high- and low-contrast neon accents, pixel headings and an arrow cursor.",
        tokens: { colors: [{ name: "Purple", hex: "#95BBEA" }, { name: "Night", hex: "#1B1033" }, { name: "Neon", hex: "#B8FF3C" }, { name: "Pink", hex: "#FF5BD1" }], fonts: ["Pixel display", "Sans-serif body"] },
      },
    ],
    device: { kind: "phone", slides: ["images/eduquest/home.jpg", "images/eduquest/login.jpg", "images/eduquest/signup.jpg"], bg: "#DCE8F8" },
    prototype: "", // TODO(Tejaswi): paste the Figma prototype share link here
    visual: { alt: "Snapshot of the EduQuest learning app redesign", art: "eduquestSnap", tone: "#DCE8F8" },
  },
  {
    id: "ghara",
    title: "Ghara Atelier",
    category: "Web · E-commerce",
    year: "",
    description:
      "A website for a Boston kintsugi atelier: a curated collection to shop, workshops to book and a field guide to the craft — quiet, gold-on-paper and slow on purpose.",
    role: "Design & front-end build",
    tools: ["Vue 3", "Vue Router", "Pinia", "Vite"],
    highlights: ["Filterable collection & bag", "Workshop booking", "Ambient sound & dark mode"],
    overview: [
      "Ghara Atelier is a website for a kintsugi restoration studio in Boston — the Japanese craft of mending broken ceramics with gold.",
      "Visitors can browse and filter the collection, add pieces to a bag, book hands-on experiences, read a field guide to the craft and reach the studio's concierge. An ambient sound toggle and a dark mode keep the mood.",
    ],
    status: "Built",
    stack: ["Vue 3", "Vue Router", "Pinia", "Vite", "CSS custom properties"],
    problem: "Craft studios usually get a gallery page and a phone number — the story of the work, the pieces for sale and the workshops end up scattered across Instagram, email and booking links.",
    solution: "One calm site where the craft, the collection and the workshops live together: shop with filters and a bag, book an experience, learn the process, and contact the studio — all in the studio's own gold-on-paper voice.",
    process: [
      { stage: "Mood", note: "Started from the craft itself: broken ceramic, gold seams, paper and ink. Lots of space and slow, quiet motion.", shots: [{ src: "images/ghara/hero.jpg", caption: "Home — the gold seam" }, { src: "images/ghara/home2.jpg", caption: "Home — the studio story" }] },
      { stage: "Collection", note: "A marketplace for restored pieces with filters, sorting and a bag that remembers what you picked.", shots: [{ src: "images/ghara/collection.jpg", caption: "Collection with filters" }] },
      { stage: "Experiences", note: "Workshops and private sessions you can book, each with its length, group size and what you take home.", shots: [{ src: "images/ghara/experiences.jpg", caption: "Experiences" }] },
      { stage: "The Craft", note: "A field guide to kintsugi — the steps, the materials and the philosophy behind mending in gold.", shots: [{ src: "images/ghara/craft.jpg", caption: "The Craft — field guide" }] },
      { stage: "Concierge", note: "A contact form with one-tap copy buttons for the studio's details, plus an ambient sound toggle and dark mode.", shots: [{ src: "images/ghara/contact.jpg", caption: "Concierge" }], points: ["Vue Router for each page", "Pinia store for the bag", "Theme and sound remembered"] },
      {
        stage: "Design system",
        note: "Paper and ink with a single seam of gold — a serif with Japanese roots for headings and a clean geometric sans for everything else.",
        tokens: { colors: [{ name: "Paper", hex: "#F1F0ED" }, { name: "Surface", hex: "#DADDE1" }, { name: "Ink", hex: "#151413" }, { name: "Night", hex: "#0E0D0C" }, { name: "Gold", hex: "#80612C" }, { name: "Photo gold", hex: "#D7B676" }], fonts: ["Shippori Mincho", "Jost"] },
      },
    ],
    device: { kind: "laptop", scroll: "images/ghara/home-full.jpg", bg: "#DCE8F8" },
    visual: { src: "images/ghara/hero.jpg", alt: "Ghara Atelier home page on a laptop", art: "systemSnap", tone: "#DCE8F8" },
  },
  {
    id: "tastyconnect",
    title: "TastyConnect",
    category: "Desktop app",
    year: "",
    description: "A recipe-sharing desktop app: browse and search recipes, post your own with a photo, leave reviews, cook from what's in your fridge and check nutrition facts.",
    role: "Design & development",
    tools: ["Java 21", "JavaFX", "MongoDB"],
    highlights: ["Post recipes with photos", "Search by ingredient", "Nutrition facts lookup"],
    overview: [
      "TastyConnect is a JavaFX desktop app for sharing recipes. People sign up, browse and search recipes, post their own with a photo and leave reviews.",
      "It can also suggest recipes from the ingredients you already have, and look up nutrition facts for any food.",
    ],
    status: "Built",
    stack: ["Java 21", "JavaFX 21 (FXML + CSS)", "MongoDB (sync driver 5.0)", "FontAwesomeFX", "Open Food Facts API"],
    problem: "Home cooks share recipes over chats and screenshots, so good recipes get lost — and it's hard to know what you can make with what's already in the fridge.",
    solution: "One desktop app to share and discover recipes, with reviews, a “cook from your fridge” search that ranks recipes by the ingredients you have, and a nutrition check.",
    process: [
      { stage: "Screens", note: "Planned nine screens: log in / sign up, home, explore, recipe detail, related recipes, search by ingredient, post a recipe, nutrition check and account.", shots: [{ src: "images/tasty/login.jpg", caption: "Log in" }, { src: "images/tasty/home.jpg", caption: "Home" }] },
      { stage: "Layouts", note: "Built each screen as an FXML layout with its own controller. Every screen after log-in shares one window and a left sidebar, so the app never opens a new window per page.", shots: [{ src: "images/tasty/explore.jpg", caption: "Explore" }] },
      { stage: "Data", note: "Users and recipes stored in MongoDB, with a data-handler layer between the screens and the database.", points: ["User and recipe models", "Post, edit and delete your own recipes", "Reviews on each recipe"] },
      { stage: "Smart features", note: "Search by ingredient ranks recipes by how many of your ingredients they cover; related recipes share at least two ingredients; nutrition comes from the Open Food Facts API.", shots: [{ src: "images/tasty/search.jpg", caption: "Search by ingredient" }, { src: "images/tasty/nutrition.jpg", caption: "Nutrition check" }] },
      {
        stage: "Design system",
        note: "One shared stylesheet for the whole app: forest green and saffron on a warm off-white, with bundled fonts loaded at start-up.",
        tokens: { colors: [{ name: "Forest", hex: "#0F3D2E" }, { name: "Forest 2", hex: "#1E5641" }, { name: "Saffron", hex: "#E9A23B" }, { name: "Ground", hex: "#EEF0F2" }, { name: "Ink", hex: "#142019" }], fonts: ["Bricolage Grotesque", "Figtree"] },
      },
    ],
    device: { kind: "laptop", slides: ["images/tasty/home.jpg", "images/tasty/explore.jpg", "images/tasty/search.jpg", "images/tasty/nutrition.jpg"], bg: "#DCE8F8" },
    visual: { src: "images/tasty/cover.jpg", alt: "TastyConnect home screen", art: "tastySnap", tone: "#DCE8F8", focus: "0% 0%" },
  },
  {
    id: "hearthforge",
    title: "Hearth & Forge",
    category: "Budget apps · AI",
    year: "",
    description: "Two budget builds: Hearth for personal and household budgets, and Forge for organisation and project budget plans — both with working AI agents.",
    role: "Product design & AI engineering",
    tools: ["AI agents", "Full-stack"],
    highlights: ["Hearth: personal & household", "Forge: project budget plans", "Functional AI agents"],
    overview: [
      "Hearth and Forge are my two master builds. Hearth handles personal and household budgets; Forge builds business budget plans for organisations and projects.",
      "Both include functional AI agents, so they show my skills as an AI developer as well as a designer.",
    ],
    status: "In planning",
    stack: ["Full-stack", "AI agents"],
    problem: "Budget tools either track spending without helping you act on it, or are too heavy for small teams planning a project.",
    solution: "Two builds with working AI agents: Hearth for personal and household budgets, and Forge for organisation and project budget plans.",
    process: [
      { stage: "Research", note: "Looked at how people plan and track budgets today, and where current tools leave them without a next step." },
      { stage: "Plan", note: "Wrote the plan for both master builds." },
      { stage: "AI agents", note: "Functional agents that suggest and take budget actions." },
      { stage: "Build", note: "In planning." },
      { stage: "Design system", note: "Shared components across Hearth and Forge." },
    ],
    device: { kind: "laptop", art: "budget", bg: "#DCE8F8" },
    visual: { alt: "Snapshot of the Hearth budget app", art: "budgetSnap", tone: "#DCE8F8" },
  },  {
    id: "carebridge",
    title: "CareBridge",
    category: "Healthcare",
    year: "",
    description:
      "An accessible patient portal and appointment-booking experience, built on its own calm, clear, clinical design system.",
    role: "UX design & design system",
    tools: ["Figma", "Design System", "Accessibility"],
    highlights: ["Appointments in a few taps", "Readable patient data", "Reusable status components"],
    overview: [
      "CareBridge is a patient portal for booking appointments and reading results without the anxiety that usually comes with healthcare software.",
      "Its design system is called “Calm, clear, clinical.” — a soft prussian and cyan palette, Nunito for the interface and IBM Plex Mono for patient data.",
    ],
    status: "Case study",
    stack: ["Figma", "Design system", "Nunito", "IBM Plex Mono"],
    problem: "Healthcare portals are often cluttered and anxious to use — results and appointments are hard to find and harder to read.",
    solution: "A calm, accessible portal for booking appointments and reading results, built on its own design system so every screen stays clear.",
    process: [
      { stage: "Discover", note: "Looked at what patients actually need: booking, results and status at a glance." },
      { stage: "Wireframes", note: "Simple layouts for appointment booking and patient data." },
      { stage: "Prototype", note: "Clickable booking and results flows." },
      { stage: "Accessibility", note: "Readable type, clear contrast and status colours that aren't the only signal." },
      {
        stage: "Design system",
        note: "“Calm, clear, clinical.” — status pills, line icons and type for patient data.",
        tokens: { colors: [{ name: "Prussian", hex: "#063247" }, { name: "Cyan", hex: "#9ED9E8" }, { name: "Light", hex: "#EAF6F9" }], fonts: ["Nunito", "IBM Plex Mono"] },
      },
    ],
    device: { kind: "laptop", art: "carebridge", bg: "#DCE8F8", locked: true },
    visual: { alt: "CareBridge cover", art: "signal", tone: "#DCE8F8" },
  },
  {
    id: "siply",
    title: "Siply",
    category: "Mobile app",
    year: "",
    description: "A hydration tracker that makes drinking enough water feel easy — log a glass in a tap and watch the day fill up.",
    role: "UX design & prototype",
    tools: ["Figma", "Prototyping"],
    highlights: ["Designed frame by frame in Figma", "Splash-to-end prototype", "More features on the way"],
    overview: [
      "Siply is a hydration tracker I designed in Figma, from the splash screen to the end of the flow.",
      "I built the full splash-to-end prototype first, and I'm adding more features next.",
    ],
    status: "Prototype · more features coming",
    stack: ["Figma", "Prototyping"],
    problem: "It's easy to forget to drink water during a busy day, and most trackers feel like a chore.",
    solution: "A light, friendly tracker: log a glass in one tap and watch your daily goal fill up.",
    process: [
      { stage: "Figma frames", note: "Designed every screen as Figma frames." },
      { stage: "Flow", note: "Mapped the journey from splash screen to the end of the flow." },
      { stage: "Prototype", note: "Built the full splash-to-end prototype first." },
      { stage: "Next features", note: "More features are on the way." },
      { stage: "Design system", note: "A calm water-blue palette with simple, rounded components." },
    ],
    device: { kind: "phone", art: "siply", bg: "#DCE8F8", locked: true },
    visual: { alt: "Snapshot of the Siply hydration tracker", art: "siplySnap", tone: "#DCE8F8" },
  },
];

/* Leave url empty to hide a link. */
export const socials = [
  { label: "LinkedIn", handle: "in/tejaswi-tallapally", url: "https://www.linkedin.com/in/tejaswi-tallapally-545ab82ba" },
  { label: "Resume", handle: "PDF", url: "resume.pdf" },
  { label: "GitHub", handle: "TODO", url: "" }, // TODO: add your GitHub URL
  { label: "Behance / Dribbble", handle: "TODO", url: "" }, // TODO: optional
];
