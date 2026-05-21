import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────────────────────
   GLOBAL CSS  (injected once)
───────────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #0b0b0f;
    --s1:       #111116;
    --s2:       #18181f;
    --s3:       #1e1e28;
    --s4:       #25252f;
    --border:   rgba(255,255,255,0.06);
    --border2:  rgba(255,255,255,0.10);
    --em:       #22c55e;
    --em-dim:   rgba(34,197,94,0.12);
    --em-glow:  rgba(34,197,94,0.25);
    --text:     #f1f5f9;
    --text2:    #94a3b8;
    --text3:    #475569;
    --gold:     #f59e0b;
  }

  html { font-size: 14px; scroll-behavior: smooth; }

  body {
    font-family: 'Heebo', sans-serif;
    background: var(--bg);
    color: var(--text);
    direction: rtl;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--s4); border-radius: 4px; }

  /* Utility classes */
  .glass {
    background: rgba(255,255,255,0.03);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--border);
  }
  .glass-em {
    background: rgba(34,197,94,0.05);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(34,197,94,0.15);
  }
  .em-text {
    background: linear-gradient(135deg, #22c55e, #4ade80);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .gold-text {
    background: linear-gradient(135deg, #f59e0b, #fbbf24, #f59e0b);
    background-size: 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 3s linear infinite;
  }
  @keyframes shimmer {
    0%,100% { background-position: 0% }
    50%      { background-position: 100% }
  }
  @keyframes floatA {
    0%,100% { transform: translateY(0px) rotate(-1.5deg); }
    50%      { transform: translateY(-12px) rotate(1deg); }
  }
  @keyframes floatB {
    0%,100% { transform: translateY(0px) rotate(2deg); }
    50%      { transform: translateY(-16px) rotate(-1deg); }
  }
  @keyframes floatC {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes tickerScroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes pulse-dot {
    0%,100% { opacity: 1; transform: scale(1); }
    50%      { opacity: 0.4; transform: scale(0.7); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideDown {
    from { opacity: 0; max-height: 0; }
    to   { opacity: 1; max-height: 400px; }
  }
  @keyframes feedSlide {
    from { opacity: 0; transform: translateY(-100%); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-up-1 { animation: fadeUp 0.6s ease both; animation-delay: 0.1s; }
  .fade-up-2 { animation: fadeUp 0.6s ease both; animation-delay: 0.2s; }
  .fade-up-3 { animation: fadeUp 0.6s ease both; animation-delay: 0.35s; }
  .fade-up-4 { animation: fadeUp 0.6s ease both; animation-delay: 0.5s; }

  .btn-em {
    background: linear-gradient(135deg, #16a34a, #22c55e);
    color: #fff;
    font-weight: 700;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Heebo', sans-serif;
  }
  .btn-em:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(34,197,94,0.35);
    filter: brightness(1.08);
  }
  .btn-outline {
    background: transparent;
    color: var(--text2);
    border: 1px solid var(--border2);
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Heebo', sans-serif;
    font-weight: 600;
  }
  .btn-outline:hover {
    border-color: var(--em);
    color: var(--em);
    background: var(--em-dim);
  }
  .card-hover {
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .card-hover:hover {
    transform: translateY(-4px);
    border-color: rgba(34,197,94,0.2) !important;
    box-shadow: 0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(34,197,94,0.1);
  }
  .odd-pill {
    background: var(--s3);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 6px 10px;
    text-align: center;
    cursor: pointer;
    transition: all 0.15s;
    user-select: none;
  }
  .odd-pill:hover { border-color: var(--em); background: var(--em-dim); }
  .odd-pill.active { border-color: var(--em); background: rgba(34,197,94,0.15); }

  .section-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--em);
    margin-bottom: 8px;
  }
  .section-title {
    font-size: clamp(24px, 4vw, 36px);
    font-weight: 800;
    color: var(--text);
    line-height: 1.15;
  }

  /* Ticker */
  .ticker-wrap { overflow: hidden; white-space: nowrap; }
  .ticker-inner { display: inline-flex; gap: 40px; animation: tickerScroll 28s linear infinite; }

  /* Feed item animation */
  .feed-item-enter { animation: feedSlide 0.4s ease both; }

  /* FAQ accordion */
  .faq-answer { overflow: hidden; transition: max-height 0.35s ease, opacity 0.3s ease; }
  .faq-answer.open { max-height: 200px; opacity: 1; }
  .faq-answer.closed { max-height: 0; opacity: 0; }

  /* Mobile nav hidden on desktop */
  @media (min-width: 768px) { .mobile-only { display: none !important; } }
  @media (max-width: 767px) { .desktop-only { display: none !important; } }
  @media (max-width: 767px) { body { padding-bottom: 64px; } }
`;

/* ─────────────────────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────────────────────── */
const SPORTS_DATA = [
  {
    id: "football", label: "⚽ כדורגל",
    matches: [
      { home: "ריאל מדריד", away: "בייארן", league: "ליגת האלופות", time: "67′", score: "2–1", live: true,  h: "1.62", d: "3.80", a: "5.40" },
      { home: "ארסנל",      away: "פ.ס.ז",   league: "ליגת האלופות", time: "28′", score: "0–0", live: true,  h: "2.05", d: "3.40", a: "3.10" },
      { home: "יובנטוס",   away: "אינטר",   league: "סרייה א",       time: "היום 21:45", score: null, live: false, h: "2.30", d: "3.20", a: "2.95" },
    ],
  },
  {
    id: "basketball", label: "🏀 כדורסל",
    matches: [
      { home: "לייקרס",   away: "סלטיקס",  league: "NBA", time: "רבע 3 · 8:42", score: "88–91", live: true,  h: "1.88", d: null, a: "1.97" },
      { home: "ווריורס",  away: "בולס",    league: "NBA", time: "מחר 02:00",     score: null,    live: false, h: "1.43", d: null, a: "2.85" },
    ],
  },
  {
    id: "tennis", label: "🎾 טניס",
    matches: [
      { home: "ג'וקוביץ'", away: "אלקראז", league: "ווימבלדון",  time: "סט 2 · 4–3",  score: "1–0 סטים", live: true,  h: "1.52", d: null, a: "2.55" },
      { home: "סינר",      away: "מדבדב",  league: "ATP Masters", time: "היום 14:00",  score: null,       live: false, h: "1.78", d: null, a: "2.08" },
    ],
  },
  {
    id: "mma", label: "🥊 MMA",
    matches: [
      { home: "מחאצ'ב", away: "אוליביירה", league: "UFC 302", time: "הלילה 23:00", score: null, live: false, h: "1.32", d: null, a: "3.40" },
    ],
  },
  {
    id: "esports", label: "🎮 eSports",
    matches: [
      { home: "NaVi",     away: "FaZe",    league: "CS2 Blast",  time: "מפה 2 · לייב", score: "1–0", live: true,  h: "1.70", d: null, a: "2.18" },
      { home: "T1",       away: "G2",      league: "LoL Worlds",  time: "היום 17:00",   score: null,  live: false, h: "1.55", d: null, a: "2.48" },
    ],
  },
];

const CASINO_GAMES = [
  { name: "בלאק ג'ק VIP",  provider: "Evolution",  rtp: "99.5%", emoji: "♠️",  gradient: "linear-gradient(135deg,#0f1a0f,#1a3a1a)", badge: "חם 🔥", players: 2841 },
  { name: "רולטה פרסטיז",  provider: "Playtech",   rtp: "97.3%", emoji: "🎡",  gradient: "linear-gradient(135deg,#1a0f0f,#3a1a1a)", badge: "לייב",  players: 1429 },
  { name: "באקארה רויאל",  provider: "Evolution",  rtp: "98.9%", emoji: "🃏",  gradient: "linear-gradient(135deg,#0f0f1a,#1a1a3a)", badge: "VIP",    players: 987  },
  { name: "Crash X",        provider: "Spribe",     rtp: "97.0%", emoji: "📈",  gradient: "linear-gradient(135deg,#0a1a14,#0f2a1e)", badge: "חדש ✨", players: 5621 },
  { name: "שמש ופירות",    provider: "Pragmatic",  rtp: "96.5%", emoji: "🍊",  gradient: "linear-gradient(135deg,#1a1000,#2a1a00)", badge: "חם 🔥",  players: 3304 },
  { name: "פוקר נואר",     provider: "PokerStars", rtp: "98.1%", emoji: "🂡",  gradient: "linear-gradient(135deg,#100a1a,#200f30)", badge: null,     players: 744  },
];

const VIP_TIERS = [
  { name: "כסף",     icon: "🥈", color: "#94a3b8", glow: "rgba(148,163,184,0.2)", cashback: "5%",  rakeback: "10%", min: "₿0.01",  perks: ["תמיכה מועדפת","בונוס שבועי","גישה לטורנירים"] },
  { name: "זהב",     icon: "🥇", color: "#f59e0b", glow: "rgba(245,158,11,0.25)", cashback: "10%", rakeback: "20%", min: "₿0.10",  perks: ["מנהל חשבון","קאשבק שבועי","שולחנות פרטיים"] },
  { name: "פלטינה",  icon: "💎", color: "#e2e8f0", glow: "rgba(226,232,240,0.2)", cashback: "15%", rakeback: "30%", min: "₿0.50",  perks: ["מנהל VIP","משיכות מהירות","הזמנות לאירועים"] },
  { name: "אובסידיאן",icon:"👑", color: "#22c55e", glow: "rgba(34,197,94,0.3)",   cashback: "20%", rakeback: "40%", min: "₿2.00",  perks: ["קצין ייעוץ","גישה ל-API","הטבות אקסקלוסיביות"] },
];

const CRYPTOS = [
  { symbol: "BTC", name: "ביטקוין",    icon: "₿", color: "#f7931a", price: "$43,820", change: "+2.4%", up: true  },
  { symbol: "ETH", name: "איתריום",    icon: "Ξ", color: "#627eea", price: "$2,318",  change: "+1.8%", up: true  },
  { symbol: "USDT",name: "טתר",        icon: "₮", color: "#26a17b", price: "$1.00",   change: "0.0%",  up: true  },
  { symbol: "SOL", name: "סולאנה",     icon: "◎", color: "#9945ff", price: "$98.40",  change: "−0.6%", up: false },
];

const TESTIMONIALS = [
  { name: "אהרן כ.", avatar: "🧑", stars: 5, text: "הפלטפורמה הכי מהירה שניסיתי – משיכה תוך דקות, אודס אמיתיים ועיצוב שמרגיש כמו Tier-1." },
  { name: "מיכל ר.", avatar: "👩", stars: 5, text: "הבלאק ג'ק הלייב ממש מדהים. הדילרים מקצועיים, התמיכה 24/7 ותמיד עונה בעברית." },
  { name: "דניאל ט.", avatar: "🧔", stars: 5, text: "Crash X ממכר להחריד. מצליח לנהל את הבנקרול שלי טוב הרבה יותר מאשר בפלטפורמות אחרות." },
];

const FAQS = [
  { q: "כמה זמן לוקחת משיכת קריפטו?", a: "משיכות קריפטו מעובדות תוך 10-30 דקות. שחקני VIP מקבלים עדיפות ומשיכות מאושרות כרגיל תוך דקות ספורות." },
  { q: "האם המשחקים הוכחתית הוגנים (Provably Fair)?", a: "כן. כל משחק משתמש ב-SHA-256 hashing לאימות הוגנות. תוצאות ניתנות לאימות עצמאי על ידי כל שחקן." },
  { q: "מה ההפקדה המינימלית?", a: "הפקדה מינימלית היא $20 שווה ערך בקריפטו. אין מינימום לשחקני VIP. אישור מיידי לכל הפקדה." },
  { q: "איך עובד מנגנון הרייקבק?", a: "רייקבק הוא אחוז מהיתרון של הבית שמוחזר לך יומיומית. כסף: 10% | זהב: 20% | פלטינה: 30% | אובסידיאן: 40%." },
  { q: "האם ניתן לשחק ממכשיר נייד?", a: "בהחלט. האפליקציה מותאמת מלאה ל-iOS ו-Android עם כניסה ביומטרית, התראות פוש ועוד." },
];

const FEED_POOL = [
  { user: "0xFa***4c", game: "Crash X",         bet: "$250",    win: "+$3,200",  mult: "12.8x", positive: true  },
  { user: "whale_***", game: "בלאק ג'ק VIP",    bet: "$5,000",  win: "+$9,800",  mult: "×2",    positive: true  },
  { user: "pro_7***",  game: "שמש ופירות",      bet: "$50",     win: "−$50",     mult: null,    positive: false },
  { user: "vic***8",   game: "רולטה פרסטיז",   bet: "$200",    win: "+$7,200",  mult: "36x",   positive: true  },
  { user: "luc***77",  game: "Crash X",          bet: "$100",    win: "+$1,410",  mult: "14.1x", positive: true  },
  { user: "dan***el",  game: "פוקר נואר",       bet: "$1,000",  win: "+$1,950",  mult: "×2",    positive: true  },
  { user: "0xBe***9a", game: "באקארה רויאל",    bet: "$500",    win: "−$500",    mult: null,    positive: false },
  { user: "sar***ah",  game: "שמש ופירות",      bet: "$25",     win: "+$840",    mult: "840x",  positive: true  },
];

/* ─────────────────────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────────────────────── */
function useIntersection(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useCounter(target, duration = 2000, active = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);
  return val;
}

/* ─────────────────────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────────────────────── */

// Live dot
const LiveDot = () => (
  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "pulse-dot 1.4s ease-in-out infinite", flexShrink: 0 }} />
);

// Section wrapper
const Section = ({ id, children, style = {} }) => (
  <section id={id} style={{ padding: "72px 0", ...style }}>{children}</section>
);

const Container = ({ children, style = {} }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", ...style }}>{children}</div>
);

const SectionHead = ({ label, title, sub }) => (
  <div style={{ marginBottom: 48 }}>
    <div className="section-label">{label}</div>
    <h2 className="section-title">{title}</h2>
    {sub && <p style={{ color: "var(--text2)", marginTop: 10, maxWidth: 520, lineHeight: 1.7, fontSize: 15 }}>{sub}</p>}
  </div>
);

// Badge
const Badge = ({ children, color = "var(--em)", bg = "var(--em-dim)" }) => (
  <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1, padding: "2px 8px", borderRadius: 4, background: bg, color, border: `1px solid ${color}33` }}>
    {children}
  </span>
);

/* ─────────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle = {
    position: "fixed", top: 0, right: 0, left: 0, zIndex: 100,
    transition: "all 0.3s",
    background: scrolled ? "rgba(11,11,15,0.97)" : "rgba(11,11,15,0.7)",
    backdropFilter: "blur(20px)",
    borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.08)" : "transparent"}`,
  };

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", height: 60, display: "flex", alignItems: "center", gap: 8 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginLeft: "auto" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#16a34a,#22c55e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>♠</div>
          <span style={{ fontWeight: 900, fontSize: 18, letterSpacing: -0.5, color: "#f1f5f9" }}>VEGA<span style={{ color: "#22c55e" }}>BET</span></span>
        </div>

        {/* Desktop nav */}
        <div className="desktop-only" style={{ display: "flex", gap: 4, flex: 1, justifyContent: "center" }}>
          {["ספורט", "קזינו", "קזינו לייב", "VIP", "מבצעים"].map(item => (
            <button key={item} style={{ background: "none", border: "none", color: "var(--text2)", fontSize: 14, fontWeight: 500, padding: "6px 14px", borderRadius: 8, cursor: "pointer", transition: "all 0.2s", fontFamily: "Heebo,sans-serif" }}
              onMouseEnter={e => { e.target.style.color = "#f1f5f9"; e.target.style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={e => { e.target.style.color = "var(--text2)"; e.target.style.background = "none"; }}>
              {item}
            </button>
          ))}
        </div>

        {/* Auth buttons */}
        <div className="desktop-only" style={{ display: "flex", gap: 8, alignItems: "center", marginRight: "auto" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#22c55e", background: "var(--em-dim)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 8, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6 }}>
            <LiveDot /> 847K מחוברים
          </div>
          <button className="btn-outline" style={{ fontSize: 13, padding: "6px 16px", borderRadius: 8 }}>כניסה</button>
          <button className="btn-em" style={{ fontSize: 13, padding: "7px 18px", borderRadius: 8 }}>הרשמה</button>
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-only" onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "none", color: "var(--text)", fontSize: 22, cursor: "pointer", marginRight: "auto" }}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mobile-only" style={{ background: "var(--s1)", borderTop: "1px solid var(--border)", padding: 16 }}>
          {["ספורט", "קזינו", "קזינו לייב", "VIP", "מבצעים"].map(item => (
            <div key={item} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)", color: "var(--text2)", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>{item}</div>
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="btn-outline" style={{ flex: 1, padding: "10px", borderRadius: 8, fontSize: 14 }}>כניסה</button>
            <button className="btn-em" style={{ flex: 1, padding: "10px", borderRadius: 8, fontSize: 14 }}>הרשמה</button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────
   TICKER
───────────────────────────────────────────────────────────── */
function Ticker() {
  const items = ["⚽ ריאל מדריד 1.62 · X 3.80 · בייארן 5.40", "🏀 לייקרס −3.5 · 1.88", "🎾 ג'וקוביץ' 1.52 · אלקראז 2.55", "🥊 מחאצ'ב 1.32 · אוליביירה 3.40", "🎮 NaVi 1.70 · FaZe 2.18", "⚽ ארסנל 2.05 · PSG 3.10"];
  return (
    <div style={{ background: "var(--s1)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "9px 0", overflow: "hidden" }}>
      <div className="ticker-inner" style={{ display: "inline-flex", gap: 48, whiteSpace: "nowrap" }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ fontSize: 12, color: "var(--text3)", display: "inline-flex", alignItems: "center", gap: 8 }}>
            {item.split(" · ").map((part, j, arr) => (
              <span key={j}>{part}{j < arr.length - 1 && <span style={{ color: "var(--s4)", margin: "0 6px" }}>·</span>}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   HERO
───────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 120, paddingBottom: 80, minHeight: "85vh", display: "flex", alignItems: "center" }}>
      {/* BG glows */}
      <div style={{ position: "absolute", top: "10%", right: "15%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 65%)", pointerEvents: "none" }} />
      {/* Subtle grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)", backgroundSize: "52px 52px", pointerEvents: "none" }} />

      <Container style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          {/* Left: copy */}
          <div>
            <div className="fade-up-1" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--em-dim)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 20, padding: "5px 14px", marginBottom: 20, fontSize: 12, fontWeight: 700, color: "#22c55e" }}>
              <LiveDot /> פלטפורמת ההימורים הפרמיום בישראל
            </div>

            <h1 className="fade-up-2" style={{ fontSize: "clamp(36px,5.5vw,60px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: -2, marginBottom: 20, color: "#f1f5f9" }}>
              הימורים ברמה<br />
              <span className="em-text">שלא ידעת שקיימת.</span>
            </h1>

            <p className="fade-up-3" style={{ fontSize: 16, color: "var(--text2)", lineHeight: 1.75, marginBottom: 32, maxWidth: 460 }}>
              אודס אטרקטיביים, קזינו לייב מהמובחרים בעולם, ותשלום קריפטו מיידי. ניסוי של 10 שניות יספיק.
            </p>

            <div className="fade-up-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn-em" style={{ fontSize: 15, padding: "13px 32px", borderRadius: 10 }}>
                התחל לשחק — בחינם →
              </button>
              <button className="btn-outline" style={{ fontSize: 15, padding: "13px 24px", borderRadius: 10 }}>
                צפה בהדגמה
              </button>
            </div>

            {/* Mini stats */}
            <div className="fade-up-4" style={{ display: "flex", gap: 32, marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
              {[["2,400+", "משחקי ספורט לייב"], ["8,000+", "משחקי קזינו"], ["<3 דק'", "זמן משיכה ממוצע"]].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "#f1f5f9" }}>{v}</div>
                  <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 3 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: floating cards */}
          <div className="desktop-only" style={{ position: "relative", height: 420 }}>
            {/* Main match card */}
            <div className="glass" style={{ position: "absolute", top: 0, right: 0, width: 280, borderRadius: 16, padding: 20, animation: "floatA 5s ease-in-out infinite" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 11, color: "var(--text3)" }}>ליגת האלופות</span>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#22c55e", display: "flex", alignItems: "center", gap: 5 }}><LiveDot /> 67′</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>🇪🇸</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>ריאל</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1 }}>2 – 1</div>
                  <div style={{ fontSize: 10, color: "var(--text3)" }}>תוצאה נוכחית</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>🇩🇪</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>בייארן</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                {[["1", "1.62"], ["X", "3.80"], ["2", "5.40"]].map(([l, v]) => (
                  <div key={l} className="odd-pill">
                    <div style={{ fontSize: 9, color: "var(--text3)", marginBottom: 2 }}>{l}</div>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Win card */}
            <div className="glass-em" style={{ position: "absolute", bottom: 60, left: 0, width: 200, borderRadius: 14, padding: 16, animation: "floatB 6s ease-in-out infinite" }}>
              <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>זכייה גדולה 🎉</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#22c55e" }}>+$48,200</div>
              <div style={{ fontSize: 11, color: "var(--text2)", marginTop: 4 }}>0xFa***4c · Crash X · 24.1x</div>
              <div style={{ marginTop: 10, height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div style={{ width: "78%", height: "100%", borderRadius: 2, background: "linear-gradient(90deg,#22c55e,#4ade80)" }} />
              </div>
            </div>

            {/* Crypto card */}
            <div className="glass" style={{ position: "absolute", top: 180, left: 30, width: 160, borderRadius: 12, padding: 14, animation: "floatC 7s ease-in-out infinite" }}>
              <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 10 }}>הפקדה מיידית</div>
              {[{ s: "BTC", c: "#f7931a", v: "+2.4%" }, { s: "ETH", c: "#627eea", v: "+1.8%" }].map(c => (
                <div key={c.s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, fontSize: 12 }}>
                  <span style={{ color: c.c, fontWeight: 800 }}>{c.s}</span>
                  <span style={{ color: "#22c55e", fontWeight: 700 }}>{c.v}</span>
                </div>
              ))}
              <div style={{ fontSize: 11, color: "#22c55e", fontWeight: 700, marginTop: 6 }}>⚡ אישור מיידי</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   SPORTSBOOK
───────────────────────────────────────────────────────────── */
function Sportsbook() {
  const [active, setActive] = useState("football");
  const [selected, setSelected] = useState({});
  const [liveOdds, setLiveOdds] = useState({});

  // Fluctuate odds
  useEffect(() => {
    const tick = () => {
      const next = {};
      SPORTS_DATA.forEach(sport => {
        sport.matches.forEach((m, mi) => {
          const key = `${sport.id}-${mi}`;
          const jitter = () => ((Math.random() - 0.5) * 0.07).toFixed(2);
          next[key] = {
            h: Math.max(1.05, parseFloat(m.h) + parseFloat(jitter())).toFixed(2),
            d: m.d ? Math.max(2.0, parseFloat(m.d) + parseFloat(jitter())).toFixed(2) : null,
            a: Math.max(1.05, parseFloat(m.a) + parseFloat(jitter())).toFixed(2),
          };
        });
      });
      setLiveOdds(next);
    };
    tick();
    const id = setInterval(tick, 2500);
    return () => clearInterval(id);
  }, []);

  const sport = SPORTS_DATA.find(s => s.id === active);

  const toggleOdd = (key) => setSelected(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <Section id="sports" style={{ background: "var(--s1)" }}>
      <Container>
        <SectionHead label="ספורט לייב" title={<>אודס מהגבוהים. <span className="em-text">בזמן אמת.</span></>} />

        {/* Sport tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
          {SPORTS_DATA.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className={active === s.id ? "btn-em" : "btn-outline"}
              style={{ fontSize: 13, padding: "8px 18px", borderRadius: 8, whiteSpace: "nowrap", flexShrink: 0 }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Matches */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {sport?.matches.map((match, mi) => {
            const key = `${active}-${mi}`;
            const odds = liveOdds[key] || { h: match.h, d: match.d, a: match.a };
            return (
              <div key={mi} className="card-hover" style={{ background: "var(--s2)", border: "1px solid var(--border)", borderRadius: 14, padding: "16px 20px", cursor: "default" }}>
                {match.live && <div style={{ width: "100%", height: 2, background: "linear-gradient(90deg,rgba(34,197,94,0.5),transparent)", borderRadius: 2, marginBottom: 14 }} />}
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 11, color: "var(--text3)" }}>{match.league}</span>
                      {match.live ? (
                        <span style={{ fontSize: 11, fontWeight: 800, color: "#22c55e", display: "flex", alignItems: "center", gap: 4 }}>
                          <LiveDot /> {match.time}
                        </span>
                      ) : (
                        <span style={{ fontSize: 11, color: "var(--text3)" }}>{match.time}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.6 }}>
                      {match.home}<br />
                      <span style={{ color: "var(--text2)" }}>{match.away}</span>
                    </div>
                  </div>

                  {/* Score */}
                  {match.score && (
                    <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: -1, flexShrink: 0 }}>{match.score}</div>
                  )}

                  {/* Odds */}
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    {[[odds.h, "1", match.home], odds.d ? [odds.d, "X", "תיקו"] : null, [odds.a, "2", match.away]].filter(Boolean).map(([val, label, sel]) => {
                      const oKey = `${key}-${label}`;
                      return (
                        <div key={label} className={`odd-pill${selected[oKey] ? " active" : ""}`}
                          onClick={() => toggleOdd(oKey)}
                          style={{ minWidth: 58 }}>
                          <div style={{ fontSize: 10, color: "var(--text3)", marginBottom: 2 }}>{label}</div>
                          <div style={{ fontSize: 14, fontWeight: 800 }}>{val}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ fontSize: 11, color: "var(--text3)", flexShrink: 0 }}>+{18 + mi * 6} שווקים</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bet slip preview */}
        {Object.values(selected).some(Boolean) && (
          <div className="glass-em" style={{ marginTop: 16, borderRadius: 14, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>תלוש הימור ({Object.values(selected).filter(Boolean).length})</span>
              <button onClick={() => setSelected({})} style={{ background: "none", border: "none", color: "var(--text3)", fontSize: 12, cursor: "pointer", fontFamily: "Heebo,sans-serif" }}>נקה הכל</button>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="number" placeholder="סכום הימור" defaultValue={50}
                style={{ flex: 1, background: "rgba(0,0,0,0.4)", border: "1px solid var(--border)", borderRadius: 8, padding: "9px 12px", color: "#f1f5f9", fontSize: 14, outline: "none", fontFamily: "Heebo,sans-serif", direction: "ltr" }} />
              <button className="btn-em" style={{ padding: "9px 24px", borderRadius: 8, fontSize: 14 }}>הנח הימור</button>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   CASINO
───────────────────────────────────────────────────────────── */
function Casino() {
  const [hovered, setHovered] = useState(null);
  return (
    <Section id="casino">
      <Container>
        <SectionHead label="קזינו פרמיום" title={<>שחק כמו <span className="em-text">מיליארדר.</span></>}
          sub="מעל 8,000 משחקים ממפתחי הקזינו המובילים בעולם. RTP גבוה. שקיפות מלאה." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
          {CASINO_GAMES.map((game, i) => (
            <div key={i} className="card-hover"
              style={{ borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)", cursor: "pointer", background: "var(--s2)", transition: "all 0.25s" }}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              {/* Thumb */}
              <div style={{ height: 140, background: game.gradient, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ fontSize: 52, transition: "transform 0.4s ease", transform: hovered === i ? "scale(1.15)" : "scale(1)" }}>{game.emoji}</div>
                {game.badge && (
                  <div style={{ position: "absolute", top: 10, right: 10 }}>
                    <Badge>{game.badge}</Badge>
                  </div>
                )}
                {hovered === i && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, backdropFilter: "blur(4px)", animation: "fadeIn 0.2s ease" }}>
                    <button className="btn-em" style={{ fontSize: 12, padding: "8px 20px", borderRadius: 8 }}>שחק עכשיו</button>
                    <button className="btn-outline" style={{ fontSize: 11, padding: "6px 16px", borderRadius: 8 }}>דמו חינם</button>
                  </div>
                )}
              </div>
              {/* Info */}
              <div style={{ padding: "12px 14px", background: "var(--s3)" }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game.name}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{game.provider}</span>
                  <span style={{ fontSize: 11, color: "#22c55e", fontWeight: 700 }}>{game.rtp}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6 }}>
                  <LiveDot />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{game.players.toLocaleString()} משחקים</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   LIVE BETS FEED
───────────────────────────────────────────────────────────── */
function LiveFeed() {
  const [feed, setFeed] = useState(() => [...FEED_POOL].sort(() => Math.random() - 0.5).slice(0, 6));

  useEffect(() => {
    const id = setInterval(() => {
      const newItem = { ...FEED_POOL[Math.floor(Math.random() * FEED_POOL.length)], _id: Date.now() };
      setFeed(prev => [newItem, ...prev.slice(0, 7)]);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <Section style={{ background: "var(--s1)" }}>
      <Container>
        <SectionHead label="פעילות לייב" title={<>הימורים <span className="em-text">בזמן אמת.</span></>} />
        <div style={{ borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 8, padding: "10px 20px", background: "var(--s3)", fontSize: 11, fontWeight: 700, color: "var(--text3)", letterSpacing: 1, textTransform: "uppercase" }}>
            <span>שחקן</span><span>משחק</span><span>הימור</span><span>תוצאה</span><span>מכפיל</span>
          </div>
          {feed.map((item, i) => (
            <div key={item._id || i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 8, padding: "12px 20px", borderTop: "1px solid var(--border)", background: i === 0 ? "rgba(34,197,94,0.03)" : "var(--s2)", fontSize: 13, alignItems: "center", animation: i === 0 ? "feedSlide 0.4s ease" : "none", transition: "background 0.5s" }}>
              <span style={{ fontFamily: "monospace", fontSize: 12, color: "var(--text2)" }}>{item.user}</span>
              <span style={{ fontWeight: 600 }}>{item.game}</span>
              <span style={{ color: "var(--text2)" }}>{item.bet}</span>
              <span style={{ fontWeight: 800, color: item.positive ? "#22c55e" : "#ef4444" }}>{item.win}</span>
              <span style={{ fontSize: 12, color: item.mult ? "#f59e0b" : "var(--text3)", fontWeight: 700 }}>{item.mult || "—"}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   VIP
───────────────────────────────────────────────────────────── */
function VIP() {
  const [active, setActive] = useState(1);
  return (
    <Section id="vip">
      <Container>
        <SectionHead label="מועדון VIP" title={<>הטבות שמגיעות לך <span className="gold-text">כבר עכשיו.</span></>}
          sub="4 רמות VIP. קאשבק שבועי, רייקבק יומי, ומנהל אישי. ככל שתשחק יותר – תרוויח יותר." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16 }}>
          {VIP_TIERS.map((tier, i) => (
            <div key={i} onClick={() => setActive(i)}
              style={{ borderRadius: 18, padding: 24, border: `1px solid ${active === i ? tier.color + "55" : "var(--border)"}`, background: active === i ? `rgba(0,0,0,0.7)` : "var(--s2)", cursor: "pointer", transition: "all 0.3s", transform: active === i ? "scale(1.03)" : "scale(1)", boxShadow: active === i ? `0 0 40px ${tier.glow}` : "none" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{tier.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: tier.color, marginBottom: 4 }}>{tier.name}</div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 16 }}>החל מ-{tier.min} / חודש</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[`${tier.cashback} קאשבק שבועי`, `${tier.rakeback} רייקבק יומי`, ...tier.perks].map((perk, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text2)" }}>
                    <span style={{ color: tier.color, fontWeight: 800, fontSize: 14 }}>✓</span>
                    {perk}
                  </div>
                ))}
              </div>
              <button className={active === i ? "btn-em" : "btn-outline"}
                style={{ width: "100%", marginTop: 20, padding: "10px", borderRadius: 10, fontSize: 13 }}>
                {active === i ? "הגש מועמדות" : "פרטים נוספים"}
              </button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   CRYPTO PAYMENTS
───────────────────────────────────────────────────────────── */
function Crypto() {
  const [prices, setPrices] = useState(CRYPTOS.map(c => ({ ...c })));

  useEffect(() => {
    const id = setInterval(() => {
      setPrices(prev => prev.map(c => {
        if (c.symbol === "USDT") return c;
        const delta = (Math.random() - 0.49) * 0.3;
        const pct = parseFloat(c.change) + delta;
        return { ...c, change: `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`, up: pct >= 0 };
      }));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <Section style={{ background: "var(--s1)" }}>
      <Container>
        <SectionHead label="תשלומי קריפטו" title={<>מיידי. <span className="em-text">ללא גבולות.</span></>}
          sub="הפקד ומשוך ב-BTC, ETH, USDT ועוד 30 מטבעות. אישור בלוקצ'יין תוך דקות." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16, marginBottom: 24 }}>
          {prices.map((c, i) => (
            <div key={i} className="card-hover" style={{ borderRadius: 16, padding: 20, background: "var(--s2)", border: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${c.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, color: c.color }}>{c.icon}</div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: c.up ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)", color: c.up ? "#22c55e" : "#ef4444" }}>{c.change}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{c.name}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: c.color, marginBottom: 12 }}>{c.price}</div>
              <button className="btn-outline" style={{ width: "100%", padding: "8px", borderRadius: 8, fontSize: 12 }}>הפקד {c.symbol}</button>
            </div>
          ))}
        </div>
        {/* Transaction feed */}
        <div className="glass-em" style={{ borderRadius: 14, padding: "12px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text2)" }}>
            <LiveDot />
            <span style={{ fontWeight: 700, color: "#22c55e" }}>פעולות אחרונות: </span>
            <span style={{ overflow: "hidden", flex: 1, whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
              ⚡ 0.024 BTC הופקד · $1,042 · לפני 2 שניות &nbsp;|&nbsp; ⚡ ETH נמשך · $500 · לפני 8 שניות &nbsp;|&nbsp; ⚡ USDT · $10,000 · אושר &nbsp;|&nbsp; ⚡ SOL · $250 · לפני 22 שניות
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   STATS
───────────────────────────────────────────────────────────── */
function Stats() {
  const [ref, visible] = useIntersection();
  const users   = useCounter(847312, 2000, visible);
  const payouts = useCounter(4820000, 2500, visible);
  const bets    = useCounter(128400, 2200, visible);
  const winners = useCounter(24810, 1800, visible);

  const fmt = (n) => n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? n.toLocaleString() : n.toString();

  return (
    <Section>
      <Container>
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
          {[
            { icon: "🟢", val: users.toLocaleString(), label: "משתמשים מחוברים", color: "#22c55e" },
            { icon: "💰", val: fmt(payouts), label: "תשלומים היום", color: "#f59e0b" },
            { icon: "📊", val: bets.toLocaleString(), label: "הימורים פעילים", color: "#818cf8" },
            { icon: "🏆", val: winners.toLocaleString(), label: "זוכים היום", color: "#22c55e" },
          ].map((s, i) => (
            <div key={i} className="card-hover glass" style={{ borderRadius: 16, padding: "28px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: s.color, fontFamily: "monospace", animation: visible ? "countUp 0.5s ease both" : "none", animationDelay: `${i * 0.1}s` }}>{visible ? (s.val) : "0"}</div>
              <div style={{ fontSize: 13, color: "var(--text3)", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   MOBILE APP
───────────────────────────────────────────────────────────── */
function MobileApp() {
  return (
    <Section style={{ background: "var(--s1)" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <SectionHead label="אפליקציה לנייד" title={<>קזינו <span className="em-text">בכף היד.</span></>}
              sub="חווית שחקן מלאה ב-iOS ו-Android. כניסה ביומטרית, התראות פוש, הפקדה ומשיכה תוך שניות." />
            {["כניסה ביומטרית ו-Face ID", "התראות פוש לזכיות ומבצעים", "ספורטבוק וקזינו מלאים", "הפקדה ומשיכה מיידית"].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, fontSize: 14, color: "var(--text2)" }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--em-dim)", border: "1px solid rgba(34,197,94,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#22c55e", fontWeight: 800, flexShrink: 0 }}>✓</span>
                {f}
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              {["🍎 App Store", "🤖 Google Play"].map(s => (
                <button key={s} className="btn-outline" style={{ padding: "10px 20px", borderRadius: 10, fontSize: 13, fontWeight: 700 }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div className="desktop-only" style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ animation: "floatC 5s ease-in-out infinite", position: "relative" }}>
              <div style={{ width: 220, borderRadius: 36, background: "#0a0a10", border: "2px solid rgba(34,197,94,0.2)", boxShadow: "0 0 80px rgba(34,197,94,0.1), 0 40px 80px rgba(0,0,0,0.6)", overflow: "hidden" }}>
                {/* Notch */}
                <div style={{ height: 36, background: "#060609", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 56, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.15)" }} />
                </div>
                {/* Screen content */}
                <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="glass-em" style={{ borderRadius: 14, padding: 12 }}>
                    <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 4 }}>יתרה</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: "#22c55e" }}>$5,248.00</div>
                    <div style={{ fontSize: 11, color: "#22c55e", opacity: 0.7 }}>+$248 היום</div>
                  </div>
                  <div className="glass" style={{ borderRadius: 14, padding: 12 }}>
                    <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 8 }}>לייב: ריאל מדריד 2–1 בייארן</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
                      {["1.62", "3.80", "5.40"].map(v => (
                        <div key={v} style={{ background: "var(--s4)", borderRadius: 6, padding: 6, textAlign: "center", fontSize: 12, fontWeight: 800 }}>{v}</div>
                      ))}
                    </div>
                  </div>
                  <div className="glass" style={{ borderRadius: 14, padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 24 }}>📈</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 700 }}>Crash X</div>
                      <div style={{ fontSize: 11, color: "#22c55e", display: "flex", alignItems: "center", gap: 4 }}><LiveDot /> 5,621 משחקים</div>
                    </div>
                    <button className="btn-em" style={{ fontSize: 11, padding: "5px 10px", borderRadius: 7 }}>שחק</button>
                  </div>
                  {/* Notification */}
                  <div style={{ borderRadius: 12, padding: 10, background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.18)", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>🎉</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700 }}>זכייה גדולה!</div>
                      <div style={{ fontSize: 11, color: "var(--text3)" }}>+$4,200 · Crash x14.2</div>
                    </div>
                  </div>
                </div>
                {/* Bottom bar */}
                <div style={{ height: 28, background: "#060609", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 60, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)" }} />
                </div>
              </div>
              {/* Ambient glow */}
              <div style={{ position: "absolute", inset: -40, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(34,197,94,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────────────────────── */
function Testimonials() {
  return (
    <Section>
      <Container>
        <SectionHead label="חוות דעת" title={<>מה <span className="em-text">השחקנים אומרים.</span></>} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card-hover" style={{ background: "var(--s2)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                {Array.from({ length: t.stars }).map((_, j) => <span key={j} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}
              </div>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, marginBottom: 16 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--s4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#22c55e" }}>שחקן מאומת ✓</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FAQ
───────────────────────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <Section style={{ background: "var(--s1)" }}>
      <Container style={{ maxWidth: 760 }}>
        <SectionHead label="שאלות נפוצות" title={<>יש לכם <span className="em-text">שאלות?</span></>} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ background: "var(--s2)", border: `1px solid ${open === i ? "rgba(34,197,94,0.2)" : "var(--border)"}`, borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s" }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px", background: "none", border: "none", cursor: "pointer", color: "#f1f5f9", fontFamily: "Heebo,sans-serif", fontSize: 15, fontWeight: 600, textAlign: "right" }}>
                <span style={{ color: "var(--em)", fontSize: 18, transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
                {faq.q}
              </button>
              <div className={`faq-answer ${open === i ? "open" : "closed"}`}>
                <p style={{ padding: "0 20px 18px", fontSize: 14, color: "var(--text2)", lineHeight: 1.75, borderTop: "1px solid var(--border)" }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────────── */
function Footer() {
  const cols = [
    { title: "פלטפורמה", links: ["ספורט", "קזינו", "קזינו לייב", "Crash X", "פוקר"] },
    { title: "החברה",    links: ["אודות", "קריירה", "עיתונות", "שותפים"] },
    { title: "תמיכה",   links: ["מרכז עזרה", "צ'אט לייב", "דסק VIP", "הימורים אחראיים"] },
  ];
  return (
    <footer style={{ background: "var(--s1)", borderTop: "1px solid var(--border)", padding: "56px 0 24px" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#16a34a,#22c55e)", display: "flex", alignItems: "center", justifyContent: "center" }}>♠</div>
              <span style={{ fontWeight: 900, fontSize: 18 }}>VEGA<span style={{ color: "#22c55e" }}>BET</span></span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text3)", lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              פלטפורמת ההימורים הפרמיום. הוכחתית הוגן. תשלומים מיידיים. חוויה ברמה עולמית.
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["18+", "SSL", "RNG", "MGA"].map(b => (
                <span key={b} style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", border: "1px solid var(--border)", borderRadius: 4, color: "var(--text3)" }}>{b}</span>
              ))}
            </div>
          </div>

          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "var(--text3)", marginBottom: 14 }}>{col.title}</div>
              {col.links.map(link => (
                <div key={link} style={{ fontSize: 13, color: "var(--text2)", marginBottom: 10, cursor: "pointer", transition: "color 0.15s" }}
                  onMouseEnter={e => e.target.style.color = "#22c55e"}
                  onMouseLeave={e => e.target.style.color = "var(--text2)"}>
                  {link}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>© 2025 VegaBet Ltd. Licensed & Regulated. All Rights Reserved.</span>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>הימורים עלולים להיות ממכרים. שחק באחריות. 18+ בלבד.</span>
        </div>
      </Container>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   MOBILE BOTTOM NAV
───────────────────────────────────────────────────────────── */
function MobileBottomNav() {
  const [active, setActive] = useState(0);
  const items = [["🏠", "בית"], ["⚽", "ספורט"], ["🎰", "קזינו"], ["🎁", "מבצעים"], ["👤", "חשבון"]];
  return (
    <div className="mobile-only" style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200, background: "rgba(17,17,22,0.97)", backdropFilter: "blur(16px)", borderTop: "1px solid var(--border)", display: "flex" }}>
      {items.map(([icon, label], i) => (
        <button key={i} onClick={() => setActive(i)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "9px 4px 7px", background: "none", border: "none", cursor: "pointer", gap: 3, color: active === i ? "#22c55e" : "var(--text3)", fontFamily: "Heebo,sans-serif", transition: "color 0.15s" }}>
          <span style={{ fontSize: 20 }}>{icon}</span>
          <span style={{ fontSize: 9, fontWeight: 600 }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────────── */
export default function App() {
  // Inject global CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 60 }}>
        <Ticker />
        <Hero />
        <Sportsbook />
        <Casino />
        <LiveFeed />
        <VIP />
        <Crypto />
        <Stats />
        <MobileApp />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
