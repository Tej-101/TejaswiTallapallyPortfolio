/* Illustrated UI snapshots of real projects, drawn in SVG (viewBox 0 0 400 400).
   Swap for real screenshots any time by setting `src` on the project's visual. */

const INK = "#1F2429";

/** Paws&Tails — pet adoption web app: browser window, nav, filters and pet cards. */
export function PawsSnapshot() {
  const coral = "#E07A5F";
  const cream = "#FFF8F0";
  const pets = [
    { name: "Milo", meta: "Dog · 2 yrs", tone: "#F4D3B5", kind: "dog" },
    { name: "Luna", meta: "Cat · 1 yr", tone: "#E9DCF5", kind: "cat" },
    { name: "Coco", meta: "Dog · 4 mo", tone: "#D7EBDD", kind: "dog" },
  ];
  return (
    <svg viewBox="0 0 400 400" width="100" height="100">
      <rect width="400" height="400" fill="#E8B795" />
      <circle cx="340" cy="70" r="90" fill="#F3CBA8" />
      {/* browser */}
      <g transform="translate(30 70)">
        <rect width="340" height="290" rx="10" fill={cream} stroke={INK} strokeOpacity=".12" />
        <rect width="340" height="22" rx="10" fill="#F1E6DA" />
        <rect y="12" width="340" height="10" fill="#F1E6DA" />
        {[12, 24, 36].map((x, i) => <circle key={x} cx={x} cy="11" r="3.4" fill={["#E86A5B", "#EDB54C", "#79B66A"][i]} />)}
        <rect x="60" y="6" width="190" height="10" rx="5" fill="#fff" />
        {/* nav */}
        <g transform="translate(14 34)">
          <circle cx="7" cy="7" r="7" fill={coral} />
          <g fill="#fff" transform="translate(7 7.6) scale(.55)">
            <ellipse cx="0" cy="3" rx="4.5" ry="3.6" />
            <circle cx="-5" cy="-2.5" r="1.8" /><circle cx="-1.8" cy="-5" r="1.8" /><circle cx="1.8" cy="-5" r="1.8" /><circle cx="5" cy="-2.5" r="1.8" />
          </g>
          <text x="19" y="11" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="11" fill={INK}>Paws&amp;Tails</text>
          {["Adopt", "About", "Shelters"].map((t, i) => (
            <text key={t} x={150 + i * 42} y="10.5" fontFamily="Inter, Arial" fontSize="7.5" fill={INK} opacity=".6">{t}</text>
          ))}
          <rect x="268" y="-1" width="44" height="15" rx="7.5" fill={INK} />
          <text x="290" y="9.5" textAnchor="middle" fontFamily="Inter, Arial" fontSize="7" fill="#fff">Log in</text>
        </g>
        {/* hero line */}
        <text x="14" y="78" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="17" fill={INK}>Find your new best friend</text>
        <text x="14" y="92" fontFamily="Inter, Arial" fontSize="7.5" fill={INK} opacity=".55">Meet pets from shelters near you</text>
        {/* filters */}
        {["All", "Dogs", "Cats", "Nearby"].map((t, i) => (
          <g key={t} transform={`translate(${14 + i * 46} 102)`}>
            <rect width="40" height="15" rx="7.5" fill={i === 0 ? coral : "#fff"} stroke={INK} strokeOpacity={i === 0 ? 0 : 0.15} />
            <text x="20" y="10.2" textAnchor="middle" fontFamily="Inter, Arial" fontSize="7" fill={i === 0 ? "#fff" : INK}>{t}</text>
          </g>
        ))}
        {/* pet cards */}
        {pets.map((p, i) => (
          <g key={p.name} transform={`translate(${14 + i * 106} 128)`}>
            <rect width="98" height="148" rx="8" fill="#fff" stroke={INK} strokeOpacity=".08" />
            <rect x="5" y="5" width="88" height="80" rx="6" fill={p.tone} />
            {p.kind === "dog" ? (
              <g transform="translate(49 46)" fill={INK}>
                <ellipse cx="0" cy="4" rx="17" ry="15" />
                <ellipse cx="-16" cy="-6" rx="6" ry="12" transform="rotate(20 -16 -6)" />
                <ellipse cx="16" cy="-6" rx="6" ry="12" transform="rotate(-20 16 -6)" />
                <circle cx="-6" cy="1" r="2" fill="#fff" /><circle cx="6" cy="1" r="2" fill="#fff" />
                <ellipse cx="0" cy="9" rx="4" ry="3" fill={coral} />
              </g>
            ) : (
              <g transform="translate(49 46)" fill={INK}>
                <path d="M-16 -16 L-10 -2 L10 -2 L16 -16 L18 4 C18 16 -18 16 -18 4 Z" />
                <circle cx="-6" cy="3" r="2" fill="#fff" /><circle cx="6" cy="3" r="2" fill="#fff" />
                <path d="M-2 8h4l-2 2.5z" fill={coral} />
              </g>
            )}
            <circle cx="82" cy="16" r="7" fill="#fff" />
            <path d="M82 19.5c-4-3-5-5-3-6.5 1.2-.8 2.4 0 3 1 .6-1 1.8-1.8 3-1 2 1.5 1 3.5-3 6.5z" fill={coral} />
            <text x="8" y="102" fontFamily="Inter Tight, Arial" fontWeight="700" fontSize="10.5" fill={INK}>{p.name}</text>
            <text x="8" y="114" fontFamily="Inter, Arial" fontSize="6.8" fill={INK} opacity=".55">{p.meta}</text>
            <rect x="8" y="122" width="82" height="17" rx="8.5" fill={i === 0 ? coral : "#F6EEE6"} />
            <text x="49" y="133.2" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="7" fill={i === 0 ? "#fff" : INK}>Meet {p.name}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** TastyConnect — recipe-sharing desktop app (Java/JavaFX): window chrome, sidebar, recipe cards. */
export function TastySnapshot() {
  const green = "#3E7B5A";
  const cream = "#FFFBF2";
  const recipes = [
    { name: "Masala Dosa", by: "by priya", tone: "#F6D88E", icon: "dosa" },
    { name: "Garden Pasta", by: "by sam", tone: "#F4B9A3", icon: "bowl" },
    { name: "Berry Pancakes", by: "by alex", tone: "#D9CCF3", icon: "stack" },
    { name: "Green Curry", by: "by mei", tone: "#C9E5C9", icon: "bowl" },
  ];
  const Icon = ({ k }: { k: string }) =>
    k === "dosa" ? (
      <g><ellipse cx="0" cy="8" rx="24" ry="7" fill="#fff" stroke={INK} strokeWidth="1.2" /><path d="M-18 6 C-12 -14 12 -14 18 6 Z" fill="#E2A33C" stroke={INK} strokeWidth="1.2" /><path d="M-8 -2 C-3 -7 3 -7 8 -2" fill="none" stroke={INK} strokeWidth="1" opacity=".5" /></g>
    ) : k === "stack" ? (
      <g>{[8, 2, -4].map((y) => <ellipse key={y} cx="0" cy={y} rx="17" ry="5" fill="#EBC27F" stroke={INK} strokeWidth="1.2" />)}<circle cx="-4" cy="-9" r="2.6" fill="#3F78D6" /><circle cx="4" cy="-8" r="2.6" fill="#3F78D6" /></g>
    ) : (
      <g><path d="M-19 -2 h38 a19 15 0 0 1 -38 0z" fill="#fff" stroke={INK} strokeWidth="1.2" /><path d="M-14 -3 c4-6 8 0 12-5 4 5 9-1 14 4" fill="none" stroke={green} strokeWidth="2.4" strokeLinecap="round" /></g>
    );
  return (
    <svg viewBox="0 0 400 400" width="100" height="100">
      <rect width="400" height="400" fill="#F2C46D" />
      <circle cx="60" cy="340" r="110" fill="#F6D48E" />
      <g transform="translate(26 62)">
        <rect width="348" height="298" rx="8" fill={cream} stroke={INK} strokeOpacity=".15" />
        {/* desktop title bar */}
        <rect width="348" height="22" rx="8" fill="#2B2A27" />
        <rect y="14" width="348" height="8" fill="#2B2A27" />
        <text x="12" y="14.5" fontFamily="Inter, Arial" fontWeight="600" fontSize="7.5" fill="#fff">TastyConnect</text>
        <g stroke="#fff" strokeWidth="1.2" fill="none" opacity=".7">
          <path d="M306 11h7" />
          <rect x="319" y="7.5" width="7" height="7" />
          <path d="M332 7.5l7 7m0-7l-7 7" />
        </g>
        {/* sidebar */}
        <rect y="22" width="78" height="276" fill={green} />
        <rect y="290" width="8" height="8" fill={green} />
        <g transform="translate(12 42)">
          <circle cx="7" cy="6" r="7" fill="#F2C46D" />
          <text x="18" y="9.5" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="9" fill="#fff">Tasty</text>
          {["Home", "Discover", "My Recipes", "Saved", "Profile"].map((t, i) => (
            <g key={t} transform={`translate(0 ${30 + i * 22})`}>
              {i === 1 && <rect x="-6" y="-9" width="66" height="17" rx="5" fill="#fff" opacity=".16" />}
              <circle cx="3" cy="-1" r="3" fill="#fff" opacity={i === 1 ? 1 : 0.55} />
              <text x="12" y="2" fontFamily="Inter, Arial" fontSize="7.2" fill="#fff" opacity={i === 1 ? 1 : 0.7}>{t}</text>
            </g>
          ))}
        </g>
        {/* toolbar */}
        <g transform="translate(92 34)">
          <text x="0" y="16" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="15" fill={INK}>Discover recipes</text>
          <rect x="0" y="26" width="160" height="17" rx="8.5" fill="#fff" stroke={INK} strokeOpacity=".15" />
          <circle cx="10" cy="34.5" r="3.2" fill="none" stroke={INK} strokeOpacity=".5" />
          <text x="18" y="37.2" fontFamily="Inter, Arial" fontSize="6.8" fill={INK} opacity=".45">Search recipes…</text>
          <rect x="174" y="26" width="72" height="17" rx="8.5" fill={green} />
          <text x="210" y="37.2" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="7" fill="#fff">+ Share recipe</text>
        </g>
        {/* recipe grid */}
        {recipes.map((r, i) => (
          <g key={r.name} transform={`translate(${92 + (i % 2) * 128} ${90 + Math.floor(i / 2) * 102})`}>
            <rect width="120" height="94" rx="7" fill="#fff" stroke={INK} strokeOpacity=".08" />
            <rect x="5" y="5" width="110" height="52" rx="5" fill={r.tone} />
            <g transform="translate(60 31)"><Icon k={r.icon} /></g>
            <text x="8" y="71" fontFamily="Inter Tight, Arial" fontWeight="700" fontSize="9" fill={INK}>{r.name}</text>
            <text x="8" y="83" fontFamily="Inter, Arial" fontSize="6.5" fill={INK} opacity=".5">{r.by}</text>
            <g transform="translate(84 80)">{[0, 1, 2, 3, 4].map((s) => <path key={s} transform={`translate(${s * 6.5} 0) scale(.42)`} d="M0-7 2-2 7-2 3 1 4.5 6 0 3-4.5 6-3 1-7-2-2-2z" fill={s < 4 ? "#E2A33C" : "#E9E2D3"} />)}</g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Siply — hydration tracker (mobile): phone with progress ring and quick-add. */
export function SiplySnapshot({ vb, fit = "meet" }: { vb?: string; fit?: "meet" | "slice" } = {}) {
  const blue = "#3D7BE0";
  return (
    <svg viewBox={vb ?? "0 0 400 400"} width="100" height="100" preserveAspectRatio={`xMidYMid ${fit}`}>
      <rect width="400" height="400" fill="#CFE3F7" />
      <circle cx="320" cy="320" r="120" fill="#BBD6F2" />
      <g transform="translate(118 36)">
        <rect width="164" height="330" rx="26" fill={INK} />
        <rect x="8" y="8" width="148" height="314" rx="20" fill="#F7FBFF" />
        <rect x="62" y="14" width="40" height="8" rx="4" fill={INK} />
        <text x="20" y="48" fontFamily="Inter, Arial" fontSize="8" fill={INK} opacity=".5">Good morning</text>
        <text x="20" y="64" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="15" fill={INK}>Stay hydrated</text>
        <g transform="translate(82 140)">
          <circle r="48" fill="none" stroke="#E3EEFB" strokeWidth="12" />
          <circle r="48" fill="none" stroke={blue} strokeWidth="12" strokeLinecap="round" strokeDasharray="301" strokeDashoffset="105" transform="rotate(-90)" />
          <path d="M0-20c8 10 13 17 13 23a13 13 0 0 1-26 0c0-6 5-13 13-23z" fill={blue} />
          <text y="30" textAnchor="middle" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="12" fill={INK}>1.3 L</text>
        </g>
        <text x="82" y="214" textAnchor="middle" fontFamily="Inter, Arial" fontSize="7.5" fill={INK} opacity=".55">of 2 L daily goal</text>
        {["+250 ml", "+500 ml"].map((t, i) => (
          <g key={t} transform={`translate(${20 + i * 64} 228)`}>
            <rect width="58" height="24" rx="12" fill={i === 0 ? blue : "#E3EEFB"} />
            <text x="29" y="15.5" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="8" fill={i === 0 ? "#fff" : INK}>{t}</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
          <g key={d} transform={`translate(${24 + d * 17} 270)`}>
            <rect x="0" y={30 - [18, 26, 14, 30, 22, 10, 24][d]} width="9" height={[18, 26, 14, 30, 22, 10, 24][d]} rx="3" fill={d === 3 ? blue : "#BBD6F2"} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** EduQuest redesign — purple base, neon accents, pixel heading, mascot, roadmap. */
export function EduQuestSnapshot({ vb }: { vb?: string } = {}) {
  const purple = "#95BBEA";
  const neon = "#B8FF3C";
  const pink = "#FF5BD1";
  return (
    <svg viewBox={vb ?? "0 0 400 400"} width="100" height="100" preserveAspectRatio="xMidYMid meet">
      <rect width="400" height="400" fill="#1B1033" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 44} y="0" width="1" height="400" fill="#fff" opacity=".05" />)}
      <g transform="translate(40 70)">
        <rect width="320" height="280" rx="16" fill="#2A1A52" stroke={purple} strokeWidth="2" />
        {/* pixel heading */}
        <g fill={neon}>
          {"LEVEL 07".split("").map((ch, i) => (
            <text key={i} x={20 + i * 14} y="40" fontFamily="'Courier New', monospace" fontWeight="900" fontSize="18">{ch}</text>
          ))}
        </g>
        <text x="20" y="58" fontFamily="Inter, Arial" fontSize="8" fill="#fff" opacity=".6">Your learning roadmap</text>
        {/* roadmap */}
        <path d="M40 220 C80 180 60 140 120 130 S200 160 230 110 S260 70 290 80" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
        {[[40, 220, neon], [120, 130, neon], [230, 110, pink], [290, 80, "#fff"]].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-11" y="-11" width="22" height="22" rx="4" fill={c as string} opacity={i === 3 ? 0.25 : 1} />
            <text y="4" textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight="900" fontSize="10" fill="#1B1033">{i + 1}</text>
          </g>
        ))}
        {/* mascot */}
        <g transform="translate(200 210)">
          <rect x="-26" y="-34" width="52" height="46" rx="12" fill={purple} stroke="#fff" strokeWidth="2" />
          <rect x="-16" y="-22" width="12" height="12" fill={neon} /><rect x="4" y="-22" width="12" height="12" fill={neon} />
          <rect x="-8" y="0" width="16" height="4" fill={pink} />
          <path d="M-6 -34v-10h12v10" fill="none" stroke="#fff" strokeWidth="2" />
          <rect x="-4" y="-50" width="8" height="8" fill={pink} />
        </g>
        {/* xp bar */}
        <rect x="20" y="250" width="200" height="10" rx="5" fill="#fff" opacity=".1" />
        <rect x="20" y="250" width="132" height="10" rx="5" fill={neon} />
        <text x="232" y="259" fontFamily="'Courier New', monospace" fontWeight="900" fontSize="9" fill={neon}>XP 660</text>
        {/* arrow cursor */}
        <path d="M268 160 l0 26 7-7 6 12 5-2-6-12 10 0z" fill="#fff" stroke="#1B1033" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Hearth & Forge — budget dashboard with an AI agent card. */
export function BudgetSnapshot({ vb }: { vb?: string } = {}) {
  const ember = "#D9622B";
  return (
    <svg viewBox={vb ?? "0 0 400 400"} width="100" height="100" preserveAspectRatio="xMidYMid meet">
      <rect width="400" height="400" fill="#EFE6DA" />
      <g transform="translate(30 66)">
        <rect width="340" height="292" rx="12" fill="#fff" stroke={INK} strokeOpacity=".1" />
        <text x="18" y="30" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="15" fill={INK}>Hearth</text>
        <text x="80" y="30" fontFamily="Inter, Arial" fontSize="8" fill={INK} opacity=".5">November budget</text>
        {[["Spent", "$1,840"], ["Left", "$660"], ["Saved", "$420"]].map(([k, v], i) => (
          <g key={k} transform={`translate(${18 + i * 104} 46)`}>
            <rect width="96" height="50" rx="8" fill={i === 0 ? INK : "#F6F1EA"} />
            <text x="10" y="18" fontFamily="Inter, Arial" fontSize="7" fill={i === 0 ? "#fff" : INK} opacity=".6">{k}</text>
            <text x="10" y="38" fontFamily="Inter Tight, Arial" fontWeight="800" fontSize="15" fill={i === 0 ? "#fff" : INK}>{v}</text>
          </g>
        ))}
        {[["Rent", 0.9], ["Groceries", 0.62], ["Transport", 0.4], ["Fun", 0.75]].map(([k, v], i) => (
          <g key={k as string} transform={`translate(18 ${120 + i * 26})`}>
            <text y="8" fontFamily="Inter, Arial" fontSize="7.5" fill={INK}>{k}</text>
            <rect x="60" y="1" width="120" height="8" rx="4" fill="#F1EAE0" />
            <rect x="60" y="1" width={120 * (v as number)} height="8" rx="4" fill={(v as number) > 0.85 ? ember : INK} />
          </g>
        ))}
        {/* AI agent card */}
        <g transform="translate(210 112)">
          <rect width="112" height="160" rx="10" fill="#F6F1EA" />
          <circle cx="18" cy="20" r="8" fill={ember} />
          <path d="M14 20h8M18 16v8" stroke="#fff" strokeWidth="1.6" />
          <text x="32" y="23" fontFamily="Inter, Arial" fontWeight="600" fontSize="8" fill={INK}>AI agent</text>
          {[44, 76].map((y, i) => (
            <rect key={y} x={i ? 26 : 10} y={y} width="76" height="26" rx="8" fill={i ? INK : "#fff"} />
          ))}
          <text x="16" y="60" fontFamily="Inter, Arial" fontSize="6.5" fill={INK}>Rent is at 90%…</text>
          <text x="32" y="92" fontFamily="Inter, Arial" fontSize="6.5" fill="#fff">Move $50 to rent?</text>
          <rect x="10" y="124" width="92" height="22" rx="11" fill={ember} />
          <text x="56" y="138" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="7.5" fill="#fff">Apply suggestion</text>
        </g>
      </g>
    </svg>
  );
}

/** Design system library — stepped nav on a line, tokens and components. */
export function SystemSnapshot() {
  const acc = "#930500";
  return (
    <svg viewBox="0 0 400 400" width="100" height="100">
      <rect width="400" height="400" fill="#E1E6EE" />
      <g transform="translate(30 66)">
        <rect width="340" height="292" rx="12" fill="#fff" />
        {/* stepped nav on a line */}
        <path d="M30 30v232" stroke={INK} strokeOpacity=".15" strokeWidth="2" />
        {["Tokens", "Type", "Buttons", "Inputs", "Cards"].map((t, i) => (
          <g key={t} transform={`translate(30 ${40 + i * 50})`}>
            <circle r={i === 2 ? 7 : 5} fill={i <= 2 ? acc : "#fff"} stroke={i <= 2 ? acc : INK} strokeOpacity={i <= 2 ? 1 : 0.25} strokeWidth="2" />
            <text x="14" y="3" fontFamily="Inter, Arial" fontSize="7.5" fontWeight={i === 2 ? 700 : 400} fill={INK} opacity={i === 2 ? 1 : 0.55}>{t}</text>
          </g>
        ))}
        {/* colour tokens */}
        {[acc, INK, "#F2C46D", "#3E7B5A", "#E07A5F", "#E6EAF0"].map((c, i) => (
          <rect key={c} x={110 + i * 34} y="24" width="28" height="28" rx="6" fill={c} stroke={INK} strokeOpacity=".08" />
        ))}
        {/* buttons */}
        <rect x="110" y="72" width="70" height="22" rx="11" fill={acc} />
        <text x="145" y="86" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="8" fill="#fff">Primary</text>
        <rect x="188" y="72" width="70" height="22" rx="11" fill="#fff" stroke={INK} strokeOpacity=".25" />
        <text x="223" y="86" textAnchor="middle" fontFamily="Inter, Arial" fontWeight="600" fontSize="8" fill={INK}>Secondary</text>
        <rect x="266" y="72" width="54" height="22" rx="11" fill="#ECEFF3" />
        <text x="293" y="86" textAnchor="middle" fontFamily="Inter, Arial" fontSize="8" fill={INK} opacity=".5">Ghost</text>
        {/* input */}
        <rect x="110" y="110" width="210" height="26" rx="7" fill="#fff" stroke={acc} strokeWidth="1.5" />
        <text x="120" y="126" fontFamily="Inter, Arial" fontSize="8" fill={INK} opacity=".55">Email address</text>
        {/* card + toggle + chips */}
        <rect x="110" y="150" width="130" height="112" rx="10" fill="#F2F4F8" />
        <rect x="120" y="160" width="110" height="50" rx="6" fill="#E1E6EE" />
        <rect x="120" y="220" width="70" height="7" rx="3.5" fill={INK} />
        <rect x="120" y="234" width="96" height="5" rx="2.5" fill={INK} opacity=".2" />
        <rect x="120" y="244" width="60" height="5" rx="2.5" fill={INK} opacity=".2" />
        <rect x="252" y="152" width="34" height="18" rx="9" fill={acc} />
        <circle cx="277" cy="161" r="7" fill="#fff" />
        {["Tag", "Chip", "Badge"].map((t, i) => (
          <g key={t} transform={`translate(252 ${184 + i * 26})`}>
            <rect width="54" height="18" rx="9" fill={["#E6EAF0", "#FDEBDD", "#DDF0E4"][i]} />
            <text x="27" y="12" textAnchor="middle" fontFamily="Inter, Arial" fontSize="7.5" fill={INK}>{t}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
