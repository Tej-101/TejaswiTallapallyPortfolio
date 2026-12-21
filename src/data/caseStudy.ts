/* Extra case-study content: the idea behind each project and two personas.
   TODO(Tejaswi): personas are drafts written from each project's audience —
   swap in the people from your own research whenever you have them. */

export type Persona = { name: string; age: number; role: string; goal: string; pain: string; quote: string };
export type CaseExtra = { idea: string; principles: string[]; personas: [Persona, Persona]; wireframes: string; wireShots?: { src: string; caption: string }[] };

export const caseExtras: Record<string, CaseExtra> = {
  carebridge: {
    idea: "Care should feel calm before it feels clever.",
    principles: ["Say it plainly — no clinical jargon on the surface", "One clear next step on every screen", "Accessible first: contrast, large targets, keyboard paths"],
    personas: [
      { name: "Maya", age: 34, role: "Working parent booking care for her family", goal: "Book a visit and check results in a few minutes, between meetings", pain: "Results are buried three menus deep and written for doctors", quote: "I just want to know if it's fine and what to do next." },
      { name: "Robert", age: 67, role: "Retired teacher, low vision", goal: "Read his results and messages without asking for help", pain: "Tiny text, timeouts and buttons that look like plain text", quote: "If I can't read it, I can't trust it." },
    ],
    wireframes: "Low-fidelity frames for the dashboard, booking flow and results view — testing the order of information before any colour.",
  },
  pawsandtails: {
    idea: "Adoption should feel like meeting a friend, not filling a form.",
    principles: ["Pets first — big photos, warm words", "Always show where a request stands", "Three roles, one simple language"],
    personas: [
      { name: "Priya", age: 27, role: "First-time adopter living in an apartment", goal: "Find a calm, apartment-friendly dog nearby and apply with confidence", pain: "Every shelter site works differently and requests disappear into email", quote: "I applied twice and never heard back — did it even go through?" },
      { name: "Dana", age: 41, role: "Shelter coordinator", goal: "List new pets fast and review requests in one place", pain: "Spreadsheets, inbox threads and no way to see who's serious", quote: "I spend more time sorting emails than matching pets." },
    ],
    wireframes: "Where it started: my first design was a sample child-adoption platform, focused on a simple transaction flow — onboarding, donating, choosing an amount and payment method, OTP and a success screen, plus connecting to an expert. I drew it mobile-first in soft blue and mustard with hand-drawn line illustrations. I later took those foundations and built Paws&Tails as a full-stack web application for pet adoption.",
    wireShots: [
      { src: "images/paws/wire/01-welcome.png", caption: "Welcome" },
      { src: "images/paws/wire/02-onboarding-1.png", caption: "Onboarding · every child deserves a home" },
      { src: "images/paws/wire/03-onboarding-2.png", caption: "Onboarding · create a profile" },
      { src: "images/paws/wire/04-onboarding-3.png", caption: "Onboarding · search & match" },
      { src: "images/paws/wire/05-onboarding-4.png", caption: "Onboarding · let's begin" },
      { src: "images/paws/wire/06-notifications.png", caption: "Notifications" },
      { src: "images/paws/wire/07-profile.png", caption: "Profile" },
      { src: "images/paws/wire/08-donate.png", caption: "Donate · details" },
      { src: "images/paws/wire/09-amount.png", caption: "Choose amount" },
      { src: "images/paws/wire/10-payment-method.png", caption: "Payment method" },
      { src: "images/paws/wire/11-otp.png", caption: "Enter OTP" },
      { src: "images/paws/wire/12-payment-success.png", caption: "Payment successful" },
      { src: "images/paws/wire/13-expert.png", caption: "Connect to an expert" },
      { src: "images/paws/wire/14-expert-form.png", caption: "Expert · message" },
      { src: "images/paws/wire/15-message-sent.png", caption: "Message sent" },
    ],
  },
  tastyconnect: {
    idea: "Start from what's in your kitchen, not from a blank search box.",
    principles: ["Ingredients are the search", "Every recipe has a face and a review", "Nutrition at a glance, never a lecture"],
    personas: [
      { name: "Arjun", age: 24, role: "Grad student cooking on a budget", goal: "Cook something good from the five things left in his fridge", pain: "Recipe sites assume a full pantry and bury the method in stories", quote: "I have eggs, spinach and rice. Now what?" },
      { name: "Linda", age: 52, role: "Home cook who shares family recipes", goal: "Keep her recipes in one place and share them with family", pain: "Recipes get lost in chats and screenshots", quote: "My best recipes live in a WhatsApp group from 2019." },
    ],
    wireframes: "Desktop frames for home, the fridge search, the recipe page and posting a recipe — sidebar navigation kept the same throughout.",
  },
  ghara: {
    idea: "Make the website as slow and careful as the craft.",
    principles: ["Space and silence over noise", "Tell the story before the sale", "Gold is a seam, never a fill"],
    personas: [
      { name: "Elena", age: 38, role: "Collector looking for a meaningful gift", goal: "Find a restored piece with a story she can pass on", pain: "Craft shops show a photo and a price, but never the history", quote: "I want to know what it survived." },
      { name: "Sam", age: 29, role: "Maker looking for a weekend workshop", goal: "Book a hands-on session and know exactly what to expect", pain: "Booking happens over DMs with no clear times or prices", quote: "Just tell me when, how long and what I take home." },
    ],
    wireframes: "Long-scroll frames for home, the collection with filters, an experience page and the concierge form.",
  },
  podium: {
    idea: "Confidence is a habit you can practise.",
    principles: ["A safe room to fail in private", "Feedback that is kind and specific", "Little and often — streaks over marathons"],
    personas: [
      { name: "Wei", age: 26, role: "Junior engineer who goes quiet in stand-ups", goal: "Share blockers clearly without rehearsing for an hour", pain: "Freezes when everyone's camera is on him", quote: "I know the answer — I just can't say it out loud in time." },
      { name: "Grace", age: 45, role: "Learning & development manager", goal: "Give her team speaking practice that fits a busy week", pain: "Workshops are expensive and nobody practises afterwards", quote: "One workshop a year doesn't build a skill." },
    ],
    wireframes: "Mobile frames for the learning path, a live practice room, the feedback card and the streak screen.",
  },
  siply: {
    idea: "One tap should be all it takes.",
    principles: ["Logging in a single tap", "Progress you can feel, not numbers to manage", "Friendly nudges, never guilt"],
    personas: [
      { name: "Jordan", age: 31, role: "Remote worker in back-to-back calls", goal: "Remember to drink water without another app to manage", pain: "Trackers ask for too many details every time", quote: "By 4 pm I realise I've had one coffee and nothing else." },
      { name: "Aisha", age: 22, role: "Student athlete", goal: "Hit her daily goal on training days", pain: "Hard to see the day at a glance", quote: "Show me how far I am from my goal — that's it." },
    ],
    wireframes: "Mobile frames from the splash and onboarding to the daily ring, quick-add and the weekly view.",
  },
  eduquest: {
    idea: "Learning can feel like a game without losing the lesson.",
    principles: ["Game energy, real usability", "Progress you can see on a map", "A mascot that cheers, never distracts"],
    personas: [
      { name: "Leo", age: 16, role: "Gamer who finds study apps boring", goal: "Feel like he's levelling up while he learns", pain: "Study apps look like forms and feel like homework", quote: "If it looked like a game, I'd actually open it." },
      { name: "Ms. Rivera", age: 35, role: "Teacher tracking her class", goal: "See who's progressing and who's stuck", pain: "Engagement drops after the first week", quote: "They try it once, then it's gone from their home screen." },
    ],
    wireframes: "Frames for the roadmap, a lesson, the level-up moment and the profile — the game layer added only after the layout worked.",
  },
  hearthforge: {
    idea: "A budget should tell you what to do next, not just what you spent.",
    principles: ["Numbers in plain words", "The AI suggests, you decide", "Light for homes, structured for teams"],
    personas: [
      { name: "Nina", age: 33, role: "Keeps her household's budget", goal: "Know at a glance if the month is on track", pain: "Spreadsheets show the damage after it's done", quote: "Tell me before rent gets tight, not after." },
      { name: "Marcus", age: 40, role: "Project lead at a small nonprofit", goal: "Plan a project budget and share it with his board", pain: "Enterprise tools are too heavy and too expensive", quote: "I need a plan I can explain in one meeting." },
    ],
    wireframes: "Frames for the Hearth dashboard, the AI agent panel and the Forge plan builder — one layout system across both apps.",
  },
};

/* ---------- case-study story, section by section ----------
   Structure: intro → the problem → why it matters → the shift → how it works →
   the screens → the process → what it delivers → a walkthrough → why it works →
   the payoff → credit & role → let's talk.
   Payoffs are design outcomes (before → after), not measured metrics. */

type Pt = { t: string; d: string };
export type Story = {
  tagline: string;
  motto: string;
  led: string;
  problem: { headline: string; sub: string; points: [Pt, Pt, Pt, Pt] };
  cost: { headline: string; chain: string[]; costs: [Pt, Pt, Pt] };
  shift: { headline: string; body: string };
  how: { headline: string; steps: Pt[]; note?: string };
  deliver: { headline: string; items: [Pt, Pt, Pt, Pt] };
  walk: { headline: string; steps: [Pt, Pt, Pt] };
  trust: { headline: string; items: [Pt, Pt, Pt, Pt] };
  payoff: { before: string; after: string; body: string };
  credits: { role: string; who: string }[];
};

export const stories: Record<string, Story> = {
  carebridge: {
    tagline: "A patient portal that feels calm before it feels clever.",
    motto: "Clear, not clinical",
    led: "I designed CareBridge end to end — the research, the flows and its design system.",
    problem: {
      headline: "Healthcare portals make simple things feel stressful.",
      sub: "Booking a visit or reading a result should take minutes. Instead it takes menus, jargon and guesswork.",
      points: [
        { t: "Results are buried", d: "Lab results sit three menus deep, written for doctors." },
        { t: "Booking is a maze", d: "Finding a slot means jumping between pages and phone calls." },
        { t: "Status is invisible", d: "Patients can't tell if a refill or referral is moving." },
        { t: "Hard to read", d: "Small type and low contrast shut out older patients." },
      ],
    },
    cost: {
      headline: "Every unclear screen becomes a phone call.",
      chain: ["Patient opens the portal", "Can't find the result", "Calls the clinic", "Front desk looks it up"],
      costs: [
        { t: "Anxiety", d: "Waiting without answers makes small things feel serious." },
        { t: "Front-desk load", d: "Staff answer questions the portal should have answered." },
        { t: "Lost trust", d: "People stop using a portal they can't read." },
      ],
    },
    shift: { headline: "Start every screen with what the patient needs next.", body: "Instead of mirroring the clinic's systems, CareBridge puts the next appointment, recent results and the status of every request on one calm home screen — in plain words, with one clear action each." },
    how: {
      headline: "From sign-in to sorted in four calm steps.",
      steps: [
        { t: "Home", d: "Next visit, results and statuses at a glance." },
        { t: "Book", d: "Pick a doctor, a time and confirm." },
        { t: "Results", d: "Plain-language results with normal ranges." },
        { t: "Track", d: "Refills and referrals with clear status pills." },
      ],
      note: "Every flow uses the same components, so patients learn the portal once.",
    },
    deliver: {
      headline: "One portal, four things patients actually use.",
      items: [
        { t: "Calm dashboard", d: "Next appointment, status pills and recent results on one screen." },
        { t: "Booking flow", d: "Doctor, date and time in a short, guided path." },
        { t: "Readable results", d: "Patient data in IBM Plex Mono with clear normal / low labels." },
        { t: "Design system", d: "“Calm, clear, clinical.” — palette, type, status colours and line icons." },
      ],
    },
    walk: {
      headline: "A morning with Maya.",
      steps: [
        { t: "Opens the portal", d: "Sees her son's next visit and a “results ready” pill on the home screen." },
        { t: "Reads the result", d: "Plain words, a normal range and one flagged value — no menus." },
        { t: "Books a follow-up", d: "Picks a time in three taps and gets a check-in button." },
      ],
    },
    trust: {
      headline: "Accessible first. Every state is clear.",
      items: [
        { t: "Contrast and size", d: "Readable type and large targets on every screen." },
        { t: "More than colour", d: "Status is shown with words and icons, not colour alone." },
        { t: "Plain language", d: "No clinical jargon on the surface." },
        { t: "One system", d: "Tokens and components keep every screen consistent." },
      ],
    },
    payoff: { before: "Three menus deep", after: "One calm home screen", body: "The answers patients look for most — what's next, what came back and what's moving — sit on the first screen they see." },
    credits: [
      { role: "UX design & design system", who: "Tejaswi Tallapally — research, flows, UI and the “Calm, clear, clinical.” system." },
    ],
  },

  pawsandtails: {
    tagline: "A pet-adoption platform that feels like meeting a friend.",
    motto: "Pets first, paperwork second",
    led: "I designed Paws&Tails and built it full-stack — from my Figma screens to a tested API.",
    problem: {
      headline: "Adopting a rescue pet is harder than it should be.",
      sub: "Adopters, shelters and admins all work around the same gaps — and pets wait longer because of it.",
      points: [
        { t: "Scattered listings", d: "Every shelter has its own site and its own rules." },
        { t: "Unclear steps", d: "Adopters don't know what an application involves." },
        { t: "Silent requests", d: "Once sent, a request disappears into an inbox." },
        { t: "Shelters in spreadsheets", d: "Listing pets and reviewing requests is manual." },
      ],
    },
    cost: {
      headline: "Each request bounces between inboxes.",
      chain: ["Adopter finds a pet", "Emails the shelter", "Coordinator sorts the inbox", "Adopter waits"],
      costs: [
        { t: "Lost adopters", d: "People give up when they hear nothing back." },
        { t: "Shelter time", d: "Coordinators sort emails instead of matching pets." },
        { t: "Longer stays", d: "Pets wait longer for a home." },
      ],
    },
    shift: { headline: "One platform, three roles, every request visible.", body: "Adopters find pets — including live nationwide listings — apply and track every step. Verified shelters list pets, review requests and run donation campaigns. Admins manage everything." },
    how: {
      headline: "From browsing to adoption in five steps.",
      steps: [
        { t: "Discover", d: "Browse pets nearby and nationwide." },
        { t: "Meet", d: "Photos, temperament and shelter details." },
        { t: "Apply", d: "A guided application with clear steps." },
        { t: "Track", d: "Every request shows where it stands." },
        { t: "Review", d: "Shelters approve from their dashboard." },
      ],
      note: "React on the front, an Express API with PostgreSQL behind it, and role-based access throughout.",
    },
    deliver: {
      headline: "A complete adoption platform, not a mock-up.",
      items: [
        { t: "Adopter app", d: "Home, adopt, pet details and donate — designed in Figma and built in React." },
        { t: "Shelter & admin dashboards", d: "List pets, review requests and run campaigns." },
        { t: "Secure accounts", d: "JWT access tokens in memory and rotating refresh tokens in httpOnly cookies." },
        { t: "Live listings", d: "Nationwide pets from RescueGroups.org behind one swappable module." },
      ],
    },
    walk: {
      headline: "Priya adopts her first dog.",
      steps: [
        { t: "Finds a match", d: "Filters for apartment-friendly dogs and opens a pet profile." },
        { t: "Applies", d: "Fills in one guided form and sees the request appear as “Pending”." },
        { t: "Gets an answer", d: "The shelter reviews it in their dashboard and the status updates." },
      ],
    },
    trust: {
      headline: "Built and tested like a real product.",
      items: [
        { t: "Role-based access", d: "Adopters, shelters and admins each see only what they should." },
        { t: "Tested end to end", d: "47 server integration tests on real Postgres and 21 front-end tests." },
        { t: "Validated input", d: "Zod schemas on every request." },
        { t: "Swappable provider", d: "Listings live behind one module, so the source can change." },
      ],
    },
    payoff: { before: "Emails and silence", after: "Every request tracked", body: "Adopters always know where they stand, and shelters review requests in one place instead of an inbox." },
    credits: [
      { role: "Design & full-stack build", who: "Tejaswi Tallapally — Figma design, React front end, Express API and tests." },
      { role: "Live listings", who: "RescueGroups.org API." },
    ],
  },

  tastyconnect: {
    tagline: "A recipe app that starts from what's in your kitchen.",
    motto: "Cook from what you have",
    led: "I designed and developed TastyConnect — every screen, the data layer and the smart features.",
    problem: {
      headline: "Good recipes get lost, and dinner starts with a blank search box.",
      sub: "Home cooks share recipes in chats and screenshots, and recipe sites assume a full pantry.",
      points: [
        { t: "Recipes get lost", d: "Family recipes live in old chats and photos." },
        { t: "Full-pantry thinking", d: "Sites don't start from what you already have." },
        { t: "No trust signal", d: "It's hard to tell which recipes are worth cooking." },
        { t: "Nutrition is a detour", d: "Checking what's in a dish means another site." },
      ],
    },
    cost: {
      headline: "Every meal starts with five open tabs.",
      chain: ["Check the fridge", "Search a recipe site", "Scroll past the story", "Look up nutrition elsewhere"],
      costs: [
        { t: "Wasted food", d: "Ingredients go unused because nothing fits them." },
        { t: "Lost recipes", d: "Good dishes disappear with old chats." },
        { t: "Decision fatigue", d: "Too many options and no way to compare." },
      ],
    },
    shift: { headline: "Your ingredients are the search.", body: "TastyConnect ranks recipes by how many of your ingredients they use, shows reviews from real cooks, and checks nutrition in the same window — all in one desktop app with a sidebar that never moves." },
    how: {
      headline: "From fridge to plate in five steps.",
      steps: [
        { t: "Sign in", d: "Log in or create an account." },
        { t: "Add ingredients", d: "Type what's in your fridge." },
        { t: "Get matches", d: "Recipes ranked by ingredient coverage." },
        { t: "Cook & review", d: "Follow the recipe and leave a review." },
        { t: "Share", d: "Post your own recipe with a photo." },
      ],
      note: "Nine FXML screens share one window and one left sidebar, so the app never opens a new window.",
    },
    deliver: {
      headline: "One desktop app for sharing and cooking.",
      items: [
        { t: "Cook from your fridge", d: "Recipes ranked by how many of your ingredients they cover." },
        { t: "Related recipes", d: "Suggestions that share at least two ingredients." },
        { t: "Nutrition check", d: "Facts for any food from the Open Food Facts API." },
        { t: "Post & review", d: "Share recipes with a photo and read other cooks' reviews." },
      ],
    },
    walk: {
      headline: "Arjun has eggs, spinach and rice.",
      steps: [
        { t: "Searches by ingredient", d: "Types his three ingredients into the fridge search." },
        { t: "Picks the top match", d: "A recipe that uses all three, with reviews from other cooks." },
        { t: "Checks nutrition", d: "Looks up the facts without leaving the app." },
      ],
    },
    trust: {
      headline: "Simple to use, structured underneath.",
      items: [
        { t: "One window", d: "Every screen after log-in lives in the same window." },
        { t: "Clean data layer", d: "A data-handler layer sits between screens and MongoDB." },
        { t: "Shared stylesheet", d: "One CSS file styles the whole app consistently." },
        { t: "Real nutrition data", d: "Facts come from Open Food Facts, not guesses." },
      ],
    },
    payoff: { before: "Five open tabs", after: "One app, one window", body: "Finding, cooking, checking and sharing a recipe all happen in the same place." },
    credits: [
      { role: "Design & development", who: "Tejaswi Tallapally — screens, FXML layouts, controllers and data layer." },
      { role: "Nutrition data", who: "Open Food Facts API." },
    ],
  },

  ghara: {
    tagline: "A website as slow and careful as the craft it sells.",
    motto: "Gold is a seam, never a fill",
    led: "I designed and built Ghara Atelier's site — from the mood to the Vue front end.",
    problem: {
      headline: "Craft studios get a gallery page and a phone number.",
      sub: "The story, the pieces and the workshops end up scattered across Instagram, email and booking links.",
      points: [
        { t: "Story is missing", d: "Visitors see a photo and a price, never the history." },
        { t: "Shopping is manual", d: "Buying a piece means messaging the studio." },
        { t: "Booking over DMs", d: "Workshops have no clear times or prices." },
        { t: "Off-brand tools", d: "Generic templates break the studio's quiet voice." },
      ],
    },
    cost: {
      headline: "Every sale starts in someone's inbox.",
      chain: ["Visitor sees a post", "Sends a message", "Studio replies by hand", "Booking happens elsewhere"],
      costs: [
        { t: "Lost buyers", d: "People leave when the next step isn't clear." },
        { t: "Studio time", d: "Makers answer the same questions again and again." },
        { t: "Diluted brand", d: "The craft's calm gets lost in busy tools." },
      ],
    },
    shift: { headline: "The craft, the collection and the workshops — in one calm place.", body: "Shop with filters and a bag, book an experience, learn the process and contact the studio, all in the studio's own gold-on-paper voice, with an ambient sound toggle and a dark mode." },
    how: {
      headline: "From first visit to booked workshop.",
      steps: [
        { t: "Arrive", d: "A slow, spacious home page tells the story." },
        { t: "Browse", d: "Filter and sort the restored collection." },
        { t: "Collect", d: "Add pieces to a bag that remembers." },
        { t: "Book", d: "Choose a workshop with length and group size." },
        { t: "Ask", d: "Reach the concierge with one-tap copy." },
      ],
      note: "Vue Router for each page, a Pinia store for the bag, and theme and sound remembered between visits.",
    },
    deliver: {
      headline: "A complete studio website.",
      items: [
        { t: "Collection", d: "A marketplace with filters, sorting and a bag." },
        { t: "Experiences", d: "Bookable workshops and private sessions." },
        { t: "The Craft", d: "A field guide to kintsugi — steps, materials and philosophy." },
        { t: "Concierge", d: "A contact form with one-tap copy buttons, sound and dark mode." },
      ],
    },
    walk: {
      headline: "Sam books a weekend workshop.",
      steps: [
        { t: "Reads the craft", d: "Learns what kintsugi involves in the field guide." },
        { t: "Picks a session", d: "Sees the length, group size and what he takes home." },
        { t: "Asks a question", d: "Copies the studio's details in one tap from the concierge." },
      ],
    },
    trust: {
      headline: "Quiet by design.",
      items: [
        { t: "Space over noise", d: "Generous spacing and slow, gentle motion." },
        { t: "Story before sale", d: "Every piece is introduced before it's sold." },
        { t: "One accent", d: "Gold appears only as a seam, never a fill." },
        { t: "Remembers you", d: "Bag, theme and sound settings persist." },
      ],
    },
    payoff: { before: "DMs and links", after: "One calm site", body: "Shopping, booking and learning about the craft happen in one place, in the studio's own voice." },
    credits: [
      { role: "Design & front-end build", who: "Tejaswi Tallapally — mood, layouts and the Vue 3 build." },
    ],
  },

  podium: {
    tagline: "A safe meeting room to practise speaking up.",
    motto: "Practise in private, speak up in public",
    led: "I shaped Podium's concept, UX and working prototype.",
    problem: {
      headline: "Many people freeze when it's their turn to speak.",
      sub: "Meetings and presentations reward confidence, but there's rarely a safe place to practise.",
      points: [
        { t: "No practice space", d: "The first rehearsal is the real meeting." },
        { t: "Feedback comes late", d: "If it comes at all, it's vague." },
        { t: "Workshops fade", d: "One training a year doesn't build a habit." },
        { t: "Cartoon apps", d: "Lesson apps don't feel like real work meetings." },
      ],
    },
    cost: {
      headline: "Ideas stay unsaid.",
      chain: ["Meeting starts", "Your turn to speak", "You freeze", "The moment passes"],
      costs: [
        { t: "Lost ideas", d: "Good thinking never reaches the team." },
        { t: "Slower growth", d: "Quiet people get overlooked." },
        { t: "Wasted training", d: "Skills fade without practice." },
      ],
    },
    shift: { headline: "Meet an AI in the middle of a real, mic'd meeting.", body: "Podium puts you in a professional meeting with an AI, not a cartoon lesson. You speak, it listens with speech-to-text, and it replies with speech-to-speech voice — on a streak-based path that makes practice a habit." },
    how: {
      headline: "Five minutes a day.",
      steps: [
        { t: "Pick a lesson", d: "Meetings, role-play or presenting." },
        { t: "Join the room", d: "A realistic meeting with an AI." },
        { t: "Speak", d: "Your words are transcribed live." },
        { t: "Get feedback", d: "Pace, fillers and clarity, kindly." },
        { t: "Keep the streak", d: "Little and often builds confidence." },
      ],
      note: "Designed to run offline on any system, on a fine-tuned open model.",
    },
    deliver: {
      headline: "A coach that's always ready.",
      items: [
        { t: "Meeting simulator", d: "Practise speaking up in a professional, mic'd setting." },
        { t: "Three lesson tracks", d: "Meeting speaking, role-play conversations, presenting & persuasion." },
        { t: "Voice in and out", d: "Speech-to-text and speech-to-speech." },
        { t: "Streaks", d: "A learning path that rewards little and often." },
      ],
    },
    walk: {
      headline: "Wei practises his stand-up update.",
      steps: [
        { t: "Joins the room", d: "Starts a 60-second “share a blocker” scenario." },
        { t: "Speaks", d: "Sees his words appear as he talks." },
        { t: "Reads feedback", d: "Gets kind, specific notes on pace and filler words." },
      ],
    },
    trust: {
      headline: "Kind, private and specific.",
      items: [
        { t: "Private by default", d: "Practice stays on your device." },
        { t: "Works offline", d: "Built to run without a connection." },
        { t: "Specific feedback", d: "Notes you can act on, not scores." },
        { t: "Real settings", d: "Meetings that feel like work, not a game." },
      ],
    },
    payoff: { before: "Rehearse in the meeting", after: "Practise before it", body: "People get a safe place to fail in private, so they're ready when it's their turn to speak." },
    credits: [
      { role: "Concept, UX & prototype", who: "Tejaswi Tallapally." },
    ],
  },

  siply: {
    tagline: "A hydration tracker where one tap is all it takes.",
    motto: "One tap, no guilt",
    led: "I designed Siply in Figma and built the full splash-to-end prototype.",
    problem: {
      headline: "Drinking enough water is easy to forget.",
      sub: "Busy days slip by, and most trackers feel like another chore.",
      points: [
        { t: "Easy to forget", d: "Back-to-back calls leave no reminder." },
        { t: "Too many fields", d: "Trackers ask for details every time." },
        { t: "No sense of progress", d: "Numbers don't show how the day is going." },
        { t: "Guilt-driven", d: "Missed goals feel like failure." },
      ],
    },
    cost: {
      headline: "Logging takes longer than drinking.",
      chain: ["Drink a glass", "Open the app", "Fill in the details", "Give up by Wednesday"],
      costs: [
        { t: "Dropped habit", d: "People stop tracking within days." },
        { t: "Low energy", d: "The day ends tired and dehydrated." },
        { t: "App fatigue", d: "One more app that nags." },
      ],
    },
    shift: { headline: "One tap logs a glass. The day fills up.", body: "Siply makes logging instant and progress visible, with a daily goal that fills like water and nudges that encourage instead of nag." },
    how: {
      headline: "Splash to sorted.",
      steps: [
        { t: "Splash", d: "A calm welcome." },
        { t: "Set a goal", d: "A quick daily target." },
        { t: "Tap to log", d: "One tap per glass." },
        { t: "Watch it fill", d: "The daily ring fills up." },
        { t: "See the week", d: "Progress at a glance." },
      ],
    },
    deliver: {
      headline: "A complete prototype, with more on the way.",
      items: [
        { t: "One-tap logging", d: "Add a glass instantly." },
        { t: "Daily progress", d: "A goal that fills like water." },
        { t: "Weekly view", d: "See the week at a glance." },
        { t: "Friendly nudges", d: "Reminders that encourage, never guilt." },
      ],
    },
    walk: {
      headline: "Jordan's busy Tuesday.",
      steps: [
        { t: "Morning", d: "Taps once after his first glass." },
        { t: "Afternoon", d: "Sees he's halfway and gets a gentle nudge." },
        { t: "Evening", d: "Hits the goal and sees the week fill in." },
      ],
    },
    trust: {
      headline: "Light by design.",
      items: [
        { t: "Fast", d: "Logging takes one tap." },
        { t: "Visual", d: "Progress you can feel." },
        { t: "Kind", d: "No guilt, no streak shaming." },
        { t: "Calm", d: "A soft water-blue palette with rounded components." },
      ],
    },
    payoff: { before: "A form per glass", after: "One tap", body: "Logging is faster than drinking, so the habit actually sticks." },
    credits: [{ role: "UX design & prototype", who: "Tejaswi Tallapally — Figma frames and the splash-to-end prototype." }],
  },

  eduquest: {
    tagline: "A learning app with game energy and real usability.",
    motto: "Game feel, real lessons",
    led: "I redesigned EduQuest's UI — from the audit to the mascot.",
    problem: {
      headline: "The app worked, but nothing made learners come back.",
      sub: "EduQuest's flows were fine. The experience was flat.",
      points: [
        { t: "Flat visuals", d: "Screens felt like forms, not adventures." },
        { t: "Hidden progress", d: "Learners couldn't see how far they'd come." },
        { t: "No personality", d: "Nothing to cheer them on." },
        { t: "Low return", d: "Engagement dropped after the first week." },
      ],
    },
    cost: {
      headline: "Learners open it once, then forget it.",
      chain: ["Download the app", "Try a lesson", "Feels like homework", "Never opened again"],
      costs: [
        { t: "Lost learners", d: "Engagement drops after week one." },
        { t: "Wasted content", d: "Good courses go unseen." },
        { t: "Weak brand", d: "Nothing memorable to share." },
      ],
    },
    shift: { headline: "Fuse video-game energy with a usable interface.", body: "Pixel headings, neon accents on the original purple base, an arrow cursor and a game-style mascot — without turning the app into a full game." },
    how: {
      headline: "How a learner moves through it.",
      steps: [
        { t: "Onboard", d: "A welcome with the mascot." },
        { t: "Roadmap", d: "Progress shown as a map." },
        { t: "Learn", d: "Courses and lessons." },
        { t: "Level up", d: "Certificates and analytics." },
        { t: "Go premium", d: "A clear payment flow." },
      ],
    },
    deliver: {
      headline: "A full redesign across the app.",
      items: [
        { t: "Screens", d: "Onboarding, home, courses, profile, settings, messages and more." },
        { t: "Roadmap", d: "Progress you can see on a map." },
        { t: "Mascot", d: "A video-game-style character based on the payment-success illustration." },
        { t: "Visual system", d: "Purple base, neon accents, pixel headings and an arrow cursor." },
      ],
    },
    walk: {
      headline: "Leo's first week.",
      steps: [
        { t: "Day 1", d: "Meets the mascot and sees his roadmap." },
        { t: "Day 3", d: "Finishes a lesson and levels up." },
        { t: "Day 7", d: "Earns a certificate and checks his analytics." },
      ],
    },
    trust: {
      headline: "Game feel that stays usable.",
      items: [
        { t: "Real usability", d: "Familiar patterns under the game layer." },
        { t: "Readable neon", d: "High- and low-contrast accents chosen for legibility." },
        { t: "Visible progress", d: "The roadmap shows where you are." },
        { t: "Helpful mascot", d: "It cheers, it never gets in the way." },
      ],
    },
    payoff: { before: "Felt like homework", after: "Feels like a quest", body: "The same lessons, now with a reason to come back." },
    credits: [{ role: "UI design", who: "Tejaswi Tallapally — redesign of the UIUX_FINAL Figma file." }],
  },

  hearthforge: {
    tagline: "Budgets that tell you what to do next.",
    motto: "The AI suggests, you decide",
    led: "I'm designing and engineering Hearth and Forge, including their AI agents.",
    problem: {
      headline: "Budget tools show the damage after it's done.",
      sub: "Personal apps track spending without helping you act, and team tools are too heavy for small projects.",
      points: [
        { t: "Rear-view only", d: "Apps report what you spent, not what's coming." },
        { t: "No next step", d: "Insight without action." },
        { t: "Too heavy for teams", d: "Enterprise tools for a one-page plan." },
        { t: "Two worlds", d: "Home and project budgets live in different tools." },
      ],
    },
    cost: {
      headline: "Surprises arrive at the end of the month.",
      chain: ["Spend through the month", "Export a spreadsheet", "Spot the problem", "Too late to fix"],
      costs: [
        { t: "Stress", d: "Rent gets tight before anyone notices." },
        { t: "Wasted time", d: "Hours spent reconciling sheets." },
        { t: "Weak plans", d: "Project budgets that are hard to explain." },
      ],
    },
    shift: { headline: "Agents that suggest the next move.", body: "Hearth handles personal and household budgets and Forge builds plans for organisations and projects. Both include working AI agents that suggest and take budget actions — with you approving every step." },
    how: {
      headline: "How a plan comes together.",
      steps: [
        { t: "Connect", d: "Bring in accounts or a plan." },
        { t: "See", d: "A clear dashboard in plain words." },
        { t: "Ask", d: "The agent explains and forecasts." },
        { t: "Decide", d: "Approve suggested actions." },
        { t: "Share", d: "Export a plan for your team." },
      ],
    },
    deliver: {
      headline: "Two builds, one system.",
      items: [
        { t: "Hearth", d: "Personal and household budgets with a forecast." },
        { t: "Forge", d: "Organisation and project budget plans." },
        { t: "AI agents", d: "Functional agents that suggest and take actions." },
        { t: "Shared components", d: "One design system across both apps." },
      ],
    },
    walk: {
      headline: "Nina checks the month.",
      steps: [
        { t: "Opens Hearth", d: "Sees the month on track in plain words." },
        { t: "Gets a heads-up", d: "The agent flags that rent will be tight." },
        { t: "Approves a fix", d: "Moves money from a flexible category." },
      ],
    },
    trust: {
      headline: "You stay in control.",
      items: [
        { t: "Human approval", d: "Agents suggest; you decide." },
        { t: "Plain numbers", d: "Every figure explained in words." },
        { t: "Right-sized", d: "Light for homes, structured for teams." },
        { t: "One system", d: "Shared components across both apps." },
      ],
    },
    payoff: { before: "Spreadsheet at month-end", after: "A heads-up before it matters", body: "Budgets that look forward, so there's time to act." },
    credits: [
      { role: "Product design & AI engineering", who: "Tejaswi Tallapally." },
    ],
  },
};
