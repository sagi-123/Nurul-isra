import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameShell, Mascot } from "./components";
import { celebrate, sfx, useRewards } from "./lib";

// --- HELPERS ---
function speak(text: string) {
  if (typeof window === "undefined") return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA";
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {}
}

// --- 1. ARABIC NUMBERS ---
const NUMBERS = [
  { digit: 1, ar: "١", word: "واحد",  latin: "Wahid",   emoji: "🍎", color: "bg-gradient-primary" },
  { digit: 2, ar: "٢", word: "اثنان", latin: "Ithnan",  emoji: "🐥", color: "bg-gradient-sun" },
  { digit: 3, ar: "٣", word: "ثلاثة", latin: "Thalatha", emoji: "🎈", color: "bg-gradient-grass" },
  { digit: 4, ar: "٤", word: "أربعة", latin: "Arba'a",  emoji: "🌸", color: "bg-gradient-candy" },
  { digit: 5, ar: "٥", word: "خمسة",  latin: "Khamsa",  emoji: "⭐", color: "bg-gradient-primary" },
  { digit: 6, ar: "٦", word: "ستة",   latin: "Sitta",   emoji: "🍩", color: "bg-gradient-sun" },
  { digit: 7, ar: "٧", word: "سبعة",  latin: "Sab'a",   emoji: "🦋", color: "bg-gradient-grass" },
  { digit: 8, ar: "٨", word: "ثمانية", latin: "Thamaniya", emoji: "🐢", color: "bg-gradient-candy" },
  { digit: 9, ar: "٩", word: "تسعة",  latin: "Tis'a",   emoji: "🌈", color: "bg-gradient-primary" },
  { digit: 10,ar: "١٠",word: "عشرة",  latin: "'Ashara", emoji: "🎉", color: "bg-gradient-sun" },
];

export function NumbersGame({ onBack }: { onBack: () => void }) {
  const { addStars, addCoins } = useRewards();
  const [idx, setIdx] = useState(0);
  const [learned, setLearned] = useState<Set<number>>(new Set());
  const item = NUMBERS[idx];

  const onTap = () => { sfx.sparkle(); speak(item.word); };
  const next = () => {
    sfx.pop();
    if (!learned.has(item.digit)) {
      const ns = new Set(learned); ns.add(item.digit); setLearned(ns);
      addStars(1); addCoins(2); celebrate();
    }
    setIdx((i) => (i + 1) % NUMBERS.length);
  };
  const prev = () => { sfx.pop(); setIdx((i) => (i - 1 + NUMBERS.length) % NUMBERS.length); };

  return (
    <GameShell title="Arabic Numbers" subtitle="Tap to hear" onBack={onBack} gradient="bg-gradient-candy">
      <div className="flex justify-center gap-1.5 mb-4">
        {NUMBERS.map((n, i) => (
          <span key={n.digit} className={`h-2 rounded-full transition-all ${i === idx ? "w-6 bg-white" : learned.has(n.digit) ? "w-2 bg-white/80" : "w-2 bg-white/30"}`} />
        ))}
      </div>
      <button onClick={onTap} className={`${item.color} rounded-3xl shadow-toy p-6 text-white flex flex-col items-center gap-3 border-4 border-white/20 animate-pop-in`}>
        <div className="font-arabic text-[7rem] leading-none drop-shadow-lg animate-float-soft">{item.ar}</div>
        <div className="font-arabic text-3xl font-black">{item.word}</div>
        <div className="text-sm font-black uppercase tracking-widest opacity-80">{item.latin} · {item.digit}</div>
      </button>
      <div className="bg-white text-slate-800 rounded-3xl p-4 shadow-pop mt-4">
        <div className="flex flex-wrap justify-center gap-2 min-h-[80px] items-center">
          {Array.from({ length: item.digit }).map((_, i) => (
            <span key={i} className="text-3xl animate-float-soft" style={{ animationDelay: `${i * 0.1}s` }}>{item.emoji}</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button onClick={prev} className="rounded-2xl py-4 font-black bg-white/20 text-white shadow-pop">◀ Back</button>
        <button onClick={next} className="rounded-2xl py-4 font-black bg-yellow text-slate-800 shadow-pop animate-glow">Next ▶</button>
      </div>
      <Mascot mood={learned.size === NUMBERS.length ? "cheer" : "guide"} />
    </GameShell>
  );
}

// --- 2. MISSING LETTER ---
const ML_QUESTIONS = [
  { word: "قمر", missingIdx: 1, correct: "م", choices: ["م", "ب", "س", "ل"], en: "Moon" },
  { word: "شمس", missingIdx: 0, correct: "ش", choices: ["ش", "ت", "ج", "ك"], en: "Sun" },
  { word: "كتاب", missingIdx: 2, correct: "ا", choices: ["ا", "ن", "ر", "ع"], en: "Book" },
];

export function MissingLetterGame({ onBack }: { onBack: () => void }) {
  const { addStars, addCoins } = useRewards();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const q = ML_QUESTIONS[i];

  const onPick = (c: string) => {
    sfx.pop(); setPicked(c);
    if (c === q.correct) {
      sfx.correct(); celebrate(); addStars(3);
      setTimeout(() => { setPicked(null); setI((i + 1) % ML_QUESTIONS.length); }, 1400);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 500);
    }
  };

  return (
    <GameShell title="Missing Letter" subtitle="Find the letter" onBack={onBack}>
      <div className={`bg-white text-slate-900 rounded-[3rem] p-8 shadow-toy mb-6 text-center border-4 border-white ${shake ? "animate-shake" : ""}`}>
        <div className="flex flex-row-reverse justify-center gap-4 font-arabic text-7xl font-black mb-2">
          {q.word.split("").map((c, idx) => (
            <span key={idx} className={idx === q.missingIdx ? "w-20 h-20 rounded-2xl border-4 border-dashed border-primary" : ""}>
              {idx === q.missingIdx ? (picked === q.correct ? q.correct : "") : c}
            </span>
          ))}
        </div>
        <p className="text-slate-400 font-black uppercase text-xs">{q.en}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {q.choices.map(c => (
          <button key={c} onClick={() => onPick(c)} className="py-6 text-5xl font-arabic font-black bg-white text-slate-800 rounded-3xl shadow-pop border-4 border-white">
            {c}
          </button>
        ))}
      </div>
      <Mascot mood={picked === q.correct ? "cheer" : "thinking"} />
    </GameShell>
  );
}

// --- 3. ARRANGE WORD ---
const AW_WORDS = [
  { word: "قمر", en: "Moon", emoji: "🌙" },
  { word: "كتاب", en: "Book", emoji: "📖" },
];

export function ArrangeWordGame({ onBack }: { onBack: () => void }) {
  const { addStars, addCoins } = useRewards();
  const [round, setRound] = useState(0);
  const target = AW_WORDS[round % AW_WORDS.length];
  const [pool, setPool] = useState<{ id: number; ch: string }[]>([]);
  const [slot, setSlot] = useState<{ id: number; ch: string }[]>([]);

  useEffect(() => {
    setPool(target.word.split("").map((ch, id) => ({ id, ch })).sort(() => Math.random() - 0.5));
    setSlot([]);
  }, [round]);

  const pickPool = (item: any) => { sfx.pop(); setPool(p => p.filter(x => x.id !== item.id)); setSlot(s => [...s, item]); };
  const pickSlot = (item: any) => { sfx.pop(); setSlot(s => s.filter(x => x.id !== item.id)); setPool(p => [...p, item]); };

  const correct = slot.length === target.word.length && slot.map(s => s.ch).join("") === target.word;

  useEffect(() => {
    if (correct) {
      sfx.correct(); celebrate(); addStars(5);
      setTimeout(() => setRound(r => r + 1), 1500);
    }
  }, [correct]);

  return (
    <GameShell title="Arrange Word" onBack={onBack} gradient="bg-gradient-grass">
      <div className="bg-white rounded-[2.5rem] p-6 shadow-toy text-center mb-6 border-4 border-white">
        <div className="text-7xl mb-2">{target.emoji}</div>
        <p className="text-xs font-black text-purple-400 uppercase tracking-widest">{target.en}</p>
      </div>
      <div className="min-h-[100px] w-full rounded-[2.5rem] bg-black/10 border-4 border-dashed border-white/20 p-4 flex flex-row-reverse justify-center gap-3 mb-6">
        {slot.map(s => <button key={s.id} onClick={() => pickSlot(s)} className="font-arabic font-black text-4xl w-16 h-16 rounded-2xl bg-white text-slate-800 shadow-pop">{s.ch}</button>)}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {pool.map(p => <button key={p.id} onClick={() => pickPool(p)} className="font-arabic font-black text-4xl w-16 h-16 rounded-2xl bg-white text-slate-800 shadow-pop">{p.ch}</button>)}
      </div>
      <Mascot mood={correct ? "cheer" : "guide"} />
    </GameShell>
  );
}

// --- 4. LETTER TRACING ---
const TRACE_LETTERS = ["أ", "ب", "ت", "ج", "د", "ر", "س", "م"];
type Pt = { x: number; y: number };

export function TracingGame({ onBack }: { onBack: () => void }) {
  const { addStars, addCoins } = useRewards();
  const [idx, setIdx] = useState(0);
  const [strokes, setStrokes] = useState<Pt[][]>([]);
  const [drawing, setDrawing] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const letter = TRACE_LETTERS[idx];

  const point = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const start = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    setDrawing(true); setStrokes(s => [...s, [point(e)]]); sfx.sparkle();
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing) return;
    setStrokes(s => {
      const last = s[s.length - 1]; const p = point(e);
      const prev = last[last.length - 1];
      if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 3) return s;
      const next = [...s]; next[next.length - 1] = [...last, p]; return next;
    });
  };
  const end = () => setDrawing(false);
  const reset = () => { sfx.pop(); setStrokes([]); };
  const done = () => {
    if (strokes.flat().length < 20) { sfx.wrong(); return; }
    sfx.correct(); celebrate(); addStars(2);
    setTimeout(() => { setStrokes([]); setIdx((idx + 1) % TRACE_LETTERS.length); }, 1300);
  };
  const path = (pts: Pt[]) => pts.map((p, i) => (i === 0 ? `M${p.x} ${p.y}` : `L${p.x} ${p.y}`)).join(" ");

  return (
    <GameShell title="Letter Tracing" onBack={onBack} gradient="bg-gradient-sun">
      <div className="relative w-full aspect-square rounded-3xl bg-white shadow-pop overflow-hidden touch-none border-4 border-white mb-6">
        <div className="absolute inset-0 grid place-items-center font-arabic font-black opacity-10 select-none pointer-events-none" style={{ fontSize: "12rem" }}>{letter}</div>
        <div className="absolute inset-0 grid place-items-center font-arabic font-black select-none pointer-events-none" style={{ fontSize: "12rem", WebkitTextStroke: "2px #ff5e9c", color: "transparent" }}>{letter}</div>
        <svg ref={svgRef} className="absolute inset-0 w-full h-full" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
          <defs><filter id="glow"><feGaussianBlur stdDeviation="3" /></filter></defs>
          {strokes.map((s, i) => (
            <g key={i}>
              <path d={path(s)} fill="none" stroke="#ff5e9c" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" opacity="0.6" />
              <path d={path(s)} fill="none" stroke="#ff5e9c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
      </div>
      <div className="flex gap-3 justify-center mb-4">
        <button onClick={reset} className="px-6 py-3 rounded-2xl bg-white text-slate-700 font-black shadow-pop">🧽 Erase</button>
        <button onClick={done} className="px-6 py-3 rounded-2xl bg-primary text-white font-black shadow-pop">✓ Done</button>
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}

// --- 5. WUDU MASTER ---
const WUDU_STEPS = [
  { id: 1, emoji: "🤲", label: "Hands", ar: "اليدين" },
  { id: 2, emoji: "👄", label: "Mouth", ar: "المضمضة" },
  { id: 3, emoji: "👃", label: "Nose", ar: "الاستنشاق" },
  { id: 4, emoji: "😊", label: "Face", ar: "الوجه" },
  { id: 5, emoji: "💪", label: "Arms", ar: "الذراعين" },
  { id: 6, emoji: "🧠", label: "Head", ar: "الرأس" },
  { id: 7, emoji: "👂", label: "Ears", ar: "الأذنين" },
  { id: 8, emoji: "🦶", label: "Feet", ar: "القدمين" },
];

export function WuduGame({ onBack }: { onBack: () => void }) {
  const { addStars, addCoins } = useRewards();
  const [order, setOrder] = useState<any[]>([]);
  const [pool, setPool] = useState<any[]>([]);
  const [shake, setShake] = useState(false);

  useEffect(() => { setPool([...WUDU_STEPS].sort(() => Math.random() - 0.5)); }, []);

  const nextId = order.length + 1;
  const tap = (s: any) => {
    if (s.id === nextId) {
      sfx.correct(); setOrder(o => [...o, s]); setPool(p => p.filter(x => x.id !== s.id));
      if (nextId === WUDU_STEPS.length) { celebrate(); addStars(5); setTimeout(() => onBack(), 2000); }
    } else {
      sfx.wrong(); setShake(true); setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <GameShell title="Wudu Master" onBack={onBack} gradient="bg-gradient-candy">
      <div className="bg-white/95 rounded-3xl p-4 shadow-pop mb-4 flex gap-1.5 flex-wrap justify-center border-4 border-white">
        {WUDU_STEPS.map(s => <div key={s.id} className={`w-9 h-9 rounded-xl grid place-items-center font-black ${order.find(o => o.id === s.id) ? "bg-green text-white" : "bg-slate-100 text-slate-300"}`}>{order.find(o => o.id === s.id) ? "✓" : s.id}</div>)}
      </div>
      <div className={`grid grid-cols-2 gap-3 ${shake ? "animate-shake" : ""}`}>
        {pool.map(s => (
          <button key={s.id} onClick={() => tap(s)} className="rounded-3xl bg-white text-slate-800 shadow-pop py-4 flex flex-col items-center border-4 border-white">
            <div className="text-5xl">{s.emoji}</div>
            <div className="font-black text-xs uppercase mt-1">{s.label}</div>
          </button>
        ))}
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}

// --- 6. SPOT DIFFERENCES ---
const SD_POOL = ["🌸", "⭐", "🐥", "🎈", "🦋", "🍎", "🐢", "☀️", "🌈", "🍩"];
function buildSD() {
  const base = Array.from({ length: 6 }).map((_, i) => ({ id: i, emoji: SD_POOL[Math.floor(Math.random()*SD_POOL.length)], left: 10 + Math.random()*70, top: 10 + Math.random()*70 }));
  const diffs = new Set<number>(); while (diffs.size < 3) diffs.add(Math.floor(Math.random()*6));
  return { base, diffs };
}

export function SpotDifferenceGame({ onBack }: { onBack: () => void }) {
  const { addStars } = useRewards();
  const [scene, setScene] = useState(buildSD());
  const [found, setFound] = useState<Set<number>>(new Set());

  const tap = (id: number) => {
    if (!scene.diffs.has(id) || found.has(id)) { sfx.wrong(); return; }
    sfx.sparkle(); const next = new Set(found); next.add(id); setFound(next);
    if (next.size === 3) { celebrate(); addStars(3); setTimeout(() => onBack(), 1500); }
  };

  const Render = ({ right }: { right?: boolean }) => (
    <div className="relative aspect-square w-full rounded-3xl bg-white shadow-pop overflow-hidden border-4 border-white">
      <div className="absolute inset-0 bg-blue-50 opacity-40" />
      {scene.base.map(it => {
        const altered = right && scene.diffs.has(it.id);
        const emoji = altered ? SD_POOL[(SD_POOL.indexOf(it.emoji) + 3) % SD_POOL.length] : it.emoji;
        return (
          <button key={it.id} onClick={() => right && tap(it.id)} className={`absolute text-4xl ${found.has(it.id) && right ? "ring-4 ring-yellow rounded-full" : ""}`} style={{ left: `${it.left}%`, top: `${it.top}%` }}>
            {emoji}
          </button>
        );
      })}
    </div>
  );

  return (
    <GameShell title="Spot Differences" onBack={onBack} gradient="bg-gradient-primary">
      <div className="flex flex-col gap-3">
        <Render />
        <Render right />
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}

// --- 7. QUIZ TIME ---
const QUIZ_QS = [
  { q: "Which animal says مَواء?", options: ["🐱 Cat", "🐶 Dog", "🐮 Cow"], correct: 0 },
  { q: "What does شمس mean?", options: ["🌙 Moon", "☀️ Sun", "⭐ Star"], correct: 1 },
];

export function QuizGame({ onBack }: { onBack: () => void }) {
  const { addStars } = useRewards();
  const [i, setI] = useState(0);
  const q = QUIZ_QS[i];

  const choose = (idx: number) => {
    if (idx === q.correct) {
      sfx.correct(); celebrate(); addStars(2);
      setTimeout(() => { if (i === QUIZ_QS.length - 1) onBack(); else setI(i + 1); }, 1300);
    } else { sfx.wrong(); }
  };

  return (
    <GameShell title="Quiz Time" onBack={onBack}>
      <div className="bg-white text-slate-800 rounded-3xl p-8 shadow-toy text-center font-black text-xl mb-6 border-4 border-white">{q.q}</div>
      <div className="grid grid-cols-1 gap-3">
        {q.options.map((o, idx) => <button key={idx} onClick={() => choose(idx)} className="rounded-3xl py-6 px-6 font-black bg-white text-slate-700 shadow-pop border-4 border-white text-left">{o}</button>)}
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}

// --- 8. COUNT OBJECTS ---
export function CountGame({ onBack }: { onBack: () => void }) {
  const { addStars } = useRewards();
  const [count] = useState(Math.floor(Math.random() * 5) + 3);
  const [picked, setPicked] = useState<number | null>(null);

  const choose = (n: number) => {
    setPicked(n);
    if (n === count) { sfx.correct(); celebrate(); addStars(3); setTimeout(() => onBack(), 1500); }
    else { sfx.wrong(); }
  };

  return (
    <GameShell title="Count Objects" onBack={onBack} gradient="bg-gradient-sun">
      <div className="bg-white rounded-[3rem] p-10 shadow-toy mb-6 text-center border-4 border-white">
        <div className="flex flex-wrap justify-center gap-4">
          {Array.from({ length: count }).map((_, i) => <span key={i} className="text-6xl animate-float-soft">🍎</span>)}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[2, 3, 4, 5, 6, 7].map(n => <button key={n} onClick={() => choose(n)} className={`py-6 text-4xl font-black rounded-3xl shadow-pop bg-white text-slate-800 border-4 border-white ${picked === n && n === count ? "bg-emerald-50" : ""}`}>{n}</button>)}
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}

// --- 9. MATCH LETTERS (MEMORY) ---
const ML_POOL = [
  { ar: "أ", en: "Alif" }, { ar: "ب", en: "Ba" }, { ar: "ت", en: "Ta" }, { ar: "ج", en: "Jeem" },
];
function buildML() {
  const cards: any[] = []; let id = 0;
  ML_POOL.forEach(p => {
    cards.push({ id: id++, key: p.ar, label: p.ar, flipped: false, matched: false });
    cards.push({ id: id++, key: p.ar, label: p.en, flipped: false, matched: false });
  });
  return cards.sort(() => Math.random() - 0.5);
}
export function MatchLettersGame({ onBack }: { onBack: () => void }) {
  const { addStars } = useRewards();
  const [cards, setCards] = useState<any[]>(buildML);
  const [open, setOpen] = useState<number[]>([]);
  const won = cards.every(c => c.matched);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open.map(i => cards[i]);
    if (a.key === b.key) {
      sfx.correct();
      setTimeout(() => {
        setCards(cs => cs.map(c => (c.id === a.id || c.id === b.id ? { ...c, matched: true } : c)));
        setOpen([]);
      }, 400);
    } else {
      sfx.wrong();
      setTimeout(() => {
        setCards(cs => cs.map(c => (c.id === a.id || c.id === b.id ? { ...c, flipped: false } : c)));
        setOpen([]);
      }, 700);
    }
  }, [open]);

  useEffect(() => { if (won) { celebrate(); addStars(4); } }, [won]);

  const flip = (idx: number) => {
    if (open.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    sfx.pop(); setCards(cs => cs.map((c, i) => (i === idx ? { ...c, flipped: true } : c))); setOpen(o => [...o, idx]);
  };

  return (
    <GameShell title="Match Letters" onBack={onBack} gradient="bg-gradient-primary">
      <div className="grid grid-cols-4 gap-2 mb-4">
        {cards.map((c, i) => (
          <button key={c.id} onClick={() => flip(i)} className={`aspect-square rounded-2xl shadow-pop font-black transition-all ${c.flipped || c.matched ? "bg-white text-slate-800 scale-105" : "bg-gradient-sun text-slate-700"}`}>
            {(c.flipped || c.matched) ? (c.label === c.key ? <span className="font-arabic text-3xl">{c.label}</span> : <span className="text-xs">{c.label}</span>) : "?"}
          </button>
        ))}
      </div>
      {won && <button onClick={() => setCards(buildML())} className="self-center px-8 py-3 rounded-2xl bg-yellow text-slate-800 font-black shadow-pop">Play Again</button>}
      <Mascot mood={won ? "cheer" : "guide"} />
    </GameShell>
  );
}

// --- 10. LETTER PUZZLE (MATCH TO PICTURE) ---
const LP_POOL = [
  { letter: "أ", emoji: "🦁", word: "أسد" }, { letter: "ب", emoji: "🚪", word: "باب" },
  { letter: "ت", emoji: "🍎", word: "تفاح" }, { letter: "ج", emoji: "🐪", word: "جمل" },
];

export function LetterMatchGame({ onBack }: { onBack: () => void }) {
  const { addStars } = useRewards();
  const [round, setRound] = useState(0);
  const pairs = useMemo(() => [...LP_POOL].sort(() => Math.random() - 0.5).slice(0, 4), [round]);
  const letters = useMemo(() => [...pairs].sort(() => Math.random() - 0.5), [pairs]);
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const onDrop = (target: any) => {
    if (!selected) return;
    if (selected === target.letter) {
      sfx.correct();
      const next = { ...matched, [target.letter]: true };
      setMatched(next); setSelected(null);
      if (Object.keys(next).length === pairs.length) { celebrate(); addStars(3); setTimeout(() => { setMatched({}); setRound(r => r + 1); }, 1500); }
    } else { sfx.wrong(); setSelected(null); }
  };

  return (
    <GameShell title="Letter Puzzle" onBack={onBack} gradient="bg-gradient-sun">
      <div className="grid grid-cols-2 gap-3 mb-6">
        {pairs.map(p => (
          <button key={p.letter} onClick={() => onDrop(p)} className={`rounded-3xl bg-white text-slate-800 shadow-pop py-4 border-4 border-white ${matched[p.letter] ? "ring-4 ring-emerald-500 animate-glow" : ""}`}>
            <div className="text-5xl">{p.emoji}</div>
            <div className="font-arabic text-xl font-black">{p.word}</div>
          </button>
        ))}
      </div>
      <div className="bg-white/20 backdrop-blur p-4 rounded-3xl grid grid-cols-4 gap-2">
        {letters.map(p => (
          <button key={p.letter} disabled={matched[p.letter]} onClick={() => { sfx.pop(); setSelected(p.letter); }} className={`font-arabic font-black text-3xl rounded-2xl py-4 shadow-pop transition-all ${matched[p.letter] ? "opacity-20" : selected === p.letter ? "bg-white text-primary scale-110 shadow-glow" : "bg-yellow text-slate-800"}`}>{p.letter}</button>
        ))}
      </div>
      <Mascot mood="guide" />
    </GameShell>
  );
}
