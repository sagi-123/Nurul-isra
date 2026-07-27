import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Trophy, Sparkles, Pencil, Type, MousePointer2, Eraser, RotateCcw, HelpCircle, Check, Eye } from "lucide-react";
import confetti from "canvas-confetti";

// --- SFX SYSTEM (WebAudio) ---
function tone(freq: number, duration = 0.15, type: OscillatorType = "sine", gain = 0.15) {
  if (typeof window === "undefined") return;
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext);
    if (!Ctx) return;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = gain;
    o.connect(g).connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    o.stop(ctx.currentTime + duration);
    setTimeout(() => ctx.close(), duration * 1000 + 50);
  } catch {}
}

export const sfx = {
  correct() {
    tone(660, 0.12, "triangle");
    setTimeout(() => tone(880, 0.18, "triangle"), 120);
    setTimeout(() => tone(1175, 0.22, "triangle"), 260);
  },
  wrong() {
    tone(220, 0.18, "sawtooth", 0.1);
    setTimeout(() => tone(180, 0.22, "sawtooth", 0.1), 160);
  },
  pop() { tone(520, 0.08, "sine", 0.12); },
  sparkle() { tone(1500, 0.08, "triangle", 0.08); setTimeout(() => tone(1900, 0.1, "triangle", 0.08), 80); },
};

export function celebrate() {
  const colors = ["#ff5e9c", "#ffd23f", "#36c5f0", "#a06cd5", "#7ed957", "#ff9f1c"];
  confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 }, colors, scalar: 1.1 });
  setTimeout(() => {
    confetti({ particleCount: 50, spread: 100, origin: { y: 0.5, x: 0.3 }, colors });
    confetti({ particleCount: 50, spread: 100, origin: { y: 0.5, x: 0.7 }, colors });
  }, 200);
}

// --- MASCOT COMPONENT ---
export function GameMascot({ mood, message }: { mood: "thinking" | "happy" | "cheering" | "sad", message: string }) {
  return (
    <motion.div 
      className="flex flex-col items-center gap-2 mt-4"
      animate={mood === "cheering" ? { y: [0, -20, 0], scale: [1, 1.1, 1] } : { y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      <div className="relative">
        <img src="/mascot.png" alt="Mascot" className="w-20 h-20 object-contain drop-shadow-xl" />
        <AnimatePresence>
          {mood === "cheering" && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-4 -right-4 text-yellow-400">
               <Star size={24} className="fill-current" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-purple-100 text-[10px] font-black text-purple-600 uppercase tracking-widest text-center max-w-[200px]">
        {message}
      </div>
    </motion.div>
  );
}

// --- GAME: MISSING LETTER ---
const ML_QUESTIONS = [
  { word: "قمر", missingIdx: 1, correct: "م", choices: ["م", "ب", "س", "ل"], en: "Moon" },
  { word: "شمس", missingIdx: 0, correct: "ش", choices: ["ش", "ت", "ج", "ك"], en: "Sun" },
  { word: "كتاب", missingIdx: 2, correct: "ا", choices: ["ا", "ن", "ر", "ع"], en: "Book" },
  { word: "بيت", missingIdx: 1, correct: "ي", choices: ["ي", "د", "ز", "ف"], en: "House" },
  { word: "تفاح", missingIdx: 2, correct: "ا", choices: ["ا", "ه", "خ", "ط"], en: "Apple" },
];

export function MissingLetterGame({ onWin }: { onWin: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const q = ML_QUESTIONS[i];

  const display = useMemo(() => {
    const chars = q.word.split("");
    chars[q.missingIdx] = picked === q.correct ? q.correct : "_";
    return chars;
  }, [q, picked]);

  const onPick = (c: string) => {
    sfx.pop();
    setPicked(c);
    if (c === q.correct) {
      sfx.correct(); celebrate();
      setTimeout(() => { 
        setPicked(null); 
        if (i === ML_QUESTIONS.length - 1) onWin();
        else setI(i + 1); 
      }, 1400);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-sm">
      <div className={`bg-white text-slate-900 rounded-[3rem] px-8 py-10 shadow-2xl w-full border-4 border-purple-100 ${shake ? "animate-shake" : ""}`}>
        <p className="text-[10px] font-black text-purple-400 uppercase text-center mb-6 tracking-widest">Find the missing letter</p>
        <div className="flex flex-row-reverse justify-center gap-4 font-arabic text-7xl font-black mb-4">
          {display.map((c, idx) => (
            <span key={idx} className={idx === q.missingIdx ? `inline-grid place-items-center w-20 h-20 rounded-2xl border-4 border-dashed ${picked === q.correct ? "border-emerald-500 bg-emerald-50" : "border-pink-500"}` : ""}>
              {c}
            </span>
          ))}
        </div>
        <p className="text-center text-sm font-black text-slate-400 italic uppercase">{q.en}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-4">
        {q.choices.map(c => (
          <button
            key={c}
            onClick={() => onPick(c)}
            className={`py-6 text-5xl font-arabic font-black bg-white text-slate-800 rounded-3xl shadow-xl border-b-8 border-slate-200 active:translate-y-1 active:border-b-0 transition-all ${picked === c && c === q.correct ? "bg-emerald-50 text-emerald-600 border-emerald-300" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>
      <GameMascot mood={picked === q.correct ? "cheering" : "thinking"} message={picked === q.correct ? "MASHALLAH! ✨" : "Tap the right letter!"} />
    </div>
  );
}

// --- GAME: ARRANGE WORD ---
const AW_WORDS = [
  { word: "قمر", en: "Moon", emoji: "🌙" },
  { word: "كتاب", en: "Book", emoji: "📖" },
  { word: "تفاح", en: "Apple", emoji: "🍎" },
  { word: "سمك", en: "Fish", emoji: "🐟" },
];

export function ArrangeWordGame({ onWin }: { onWin: () => void }) {
  const [round, setRound] = useState(0);
  const target = AW_WORDS[round % AW_WORDS.length];
  const [pool, setPool] = useState<{ id: number; ch: string }[]>([]);
  const [slot, setSlot] = useState<{ id: number; ch: string }[]>([]);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setPool(target.word.split("").map((ch, id) => ({ id, ch })).sort(() => Math.random() - 0.5));
    setSlot([]);
  }, [round]);

  const pickPool = (item: { id: number; ch: string }) => {
    sfx.pop();
    setPool(p => p.filter(x => x.id !== item.id));
    setSlot(s => [...s, item]);
  };
  const pickSlot = (item: { id: number; ch: string }) => {
    sfx.pop();
    setSlot(s => s.filter(x => x.id !== item.id));
    setPool(p => [...p, item]);
  };

  const built = useMemo(() => slot.map(s => s.ch).join(""), [slot]);
  const complete = slot.length === target.word.length;
  const correct = complete && built === target.word;

  useEffect(() => {
    if (!complete) return;
    if (correct) {
      sfx.correct(); celebrate();
      setTimeout(() => {
        if (round === AW_WORDS.length - 1) onWin();
        else setRound(r => r + 1);
      }, 1500);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => {
        setShake(false);
        setPool(p => [...p, ...slot]);
        setSlot([]);
      }, 700);
    }
  }, [complete, correct]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-sm">
      <div className="bg-white rounded-[2.5rem] p-6 shadow-2xl text-center w-full border-4 border-white">
        <div className="text-7xl mb-2">{target.emoji}</div>
        <p className="text-xs font-black text-purple-400 uppercase tracking-widest">{target.en}</p>
      </div>

      <div className={`min-h-[100px] w-full rounded-[2.5rem] bg-black/10 border-4 border-dashed border-white/20 p-4 flex flex-row-reverse justify-center items-center gap-3 ${shake ? "animate-shake" : ""}`}>
        {slot.length === 0 && <span className="font-black text-white/20 uppercase tracking-widest text-[10px]">Tap letters below</span>}
        {slot.map(s => (
          <button key={s.id} onClick={() => pickSlot(s)} className="font-arabic font-black text-4xl w-16 h-16 rounded-2xl bg-white text-slate-800 shadow-xl border-b-4 border-slate-200">
            {s.ch}
          </button>
        ))}
      </div>

      <div className="w-full bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-6 border border-white/10">
        <p className="text-[10px] font-black text-white/40 uppercase mb-4 text-center tracking-widest">Available Letters</p>
        <div className="flex flex-wrap justify-center gap-3">
          {pool.map(p => (
            <button key={p.id} onClick={() => pickPool(p)} className="font-arabic font-black text-4xl w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl border-b-4 border-indigo-700 active:translate-y-1 active:border-b-0 transition-all">
              {p.ch}
            </button>
          ))}
        </div>
      </div>
      <GameMascot mood={correct ? "cheering" : "thinking"} message={correct ? "Perfect order! 🌟" : "Make the word!"} />
    </div>
  );
}

// --- GAME: COUNT OBJECTS ---
const COUNT_ITEMS = [
  { emoji: "🍎", count: 3, choices: [2, 3, 5, 4], en: "Apples" },
  { emoji: "🌟", count: 5, choices: [4, 6, 5, 3], en: "Stars" },
  { emoji: "🎈", count: 2, choices: [1, 2, 4, 3], en: "Balloons" },
  { emoji: "🐱", count: 4, choices: [4, 5, 2, 3], en: "Cats" },
];

export function CountGame({ onWin }: { onWin: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = COUNT_ITEMS[i];

  const onPick = (n: number) => {
    sfx.pop();
    setPicked(n);
    if (n === q.count) {
      sfx.correct(); celebrate();
      setTimeout(() => {
        setPicked(null);
        if (i === COUNT_ITEMS.length - 1) onWin();
        else setI(i + 1);
      }, 1500);
    } else {
      sfx.wrong();
      setTimeout(() => setPicked(null), 500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-sm">
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl w-full text-center border-4 border-indigo-100">
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {Array.from({ length: q.count }).map((_, idx) => (
            <motion.div key={idx} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: idx * 0.1 }} className="text-6xl drop-shadow-lg">
              {q.emoji}
            </motion.div>
          ))}
        </div>
        <p className="text-sm font-black text-indigo-400 uppercase tracking-[0.2em]">How many {q.en}?</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-4">
        {q.choices.map(n => (
          <button
            key={n}
            onClick={() => onPick(n)}
            className={`py-8 text-4xl font-black bg-white text-indigo-600 rounded-[2rem] shadow-xl border-b-8 border-indigo-100 active:translate-y-1 active:border-b-0 transition-all ${picked === n && n === q.count ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""}`}
          >
            {n}
          </button>
        ))}
      </div>
      <GameMascot mood={picked === q.count ? "cheering" : "thinking"} message={picked === q.count ? "You can count! 🔢" : "Count them all!"} />
    </div>
  );
}

// --- GAME: SPOT DIFFERENCE ---
const SD_POOL = ["🌸", "⭐", "🐥", "🎈", "🦋", "🍎", "🐢", "☀️", "🌈", "🍩"];
function rand(n: number) { return Math.floor(Math.random() * n); }

function buildScene() {
  const base = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    emoji: SD_POOL[rand(SD_POOL.length)],
    left: 8 + rand(75),
    top: 8 + rand(75),
  }));
  const diffIds = new Set<number>();
  while (diffIds.size < 3) diffIds.add(rand(base.length));
  return { base, diffIds };
}

export function SpotDifferenceGame({ onWin }: { onWin: () => void }) {
  const [round, setRound] = useState(0);
  const { base, diffIds } = useMemo(buildScene, [round]);
  const [found, setFound] = useState<Set<number>>(new Set());
  const [missTap, setMissTap] = useState(0);

  const tap = (id: number) => {
    if (!diffIds.has(id)) {
      sfx.wrong();
      setMissTap(t => t + 1);
      return;
    }
    if (found.has(id)) return;
    sfx.sparkle();
    const next = new Set(found); next.add(id);
    setFound(next);
    if (next.size === diffIds.size) {
      celebrate();
      setTimeout(() => { 
        if (round === 2) onWin();
        else { setFound(new Set()); setRound(r => r + 1); setMissTap(0); }
      }, 1500);
    }
  };

  const Scene = ({ side }: { side: "left" | "right" }) => (
    <div className="relative aspect-square w-full rounded-[2.5rem] bg-white shadow-xl overflow-hidden border-4 border-white">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50" />
      {base.map(it => {
        const altered = side === "right" && diffIds.has(it.id);
        const emoji = altered ? SD_POOL[(SD_POOL.indexOf(it.emoji) + 3) % SD_POOL.length] : it.emoji;
        return (
          <button
            key={it.id + side}
            onClick={() => side === "right" && tap(it.id)}
            className={`absolute text-5xl transition-all ${found.has(it.id) && side === "right" ? "ring-4 ring-yellow-400 rounded-full bg-yellow-400/20" : ""}`}
            style={{ left: `${it.left}%`, top: `${it.top}%` }}
          >
            {emoji}
            {found.has(it.id) && side === "right" && <span className="absolute -top-2 -right-2 text-base animate-pulse">✨</span>}
          </button>
        );
      })}
      <span className="absolute bottom-2 left-4 text-[8px] font-black uppercase text-slate-300 tracking-widest">
        {side === "left" ? "Original" : "Tap differences"}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm">
      <div className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-2">Found {found.size} / {diffIds.size}</div>
      <Scene side="left" />
      <Scene side="right" />
      <GameMascot mood={found.size === diffIds.size ? "cheering" : "thinking"} message="Tap on the right picture! 🔍" />
    </div>
  );
}

// --- GAME: QUIZ TIME ---
const QUIZ_QS = [
  {
    q: "Which animal says مَواء (meow)?",
    options: [
      { label: "🐱 Cat", correct: true },
      { label: "🐶 Dog" },
      { label: "🐮 Cow" },
      { label: "🐑 Sheep" },
    ],
  },
  {
    q: "Which one means شمس (Sun)?",
    options: [
      { label: "🌙 Moon" },
      { label: "☀️ Sun", correct: true },
      { label: "⭐ Star" },
      { label: "☁️ Cloud" },
    ],
  },
  {
    q: "How do you say 'water' in Arabic?",
    options: [
      { label: "ماء (Maa')", correct: true },
      { label: "خبز (Khubz)" },
      { label: "نار (Naar)" },
      { label: "ورد (Ward)" },
    ],
  },
];

export function QuizGame({ onWin }: { onWin: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const q = QUIZ_QS[i];

  const choose = (idx: number) => {
    sfx.pop(); setPicked(idx);
    if (q.options[idx].correct) {
      sfx.correct(); celebrate();
      setTimeout(() => { 
        setPicked(null); 
        if (i === QUIZ_QS.length - 1) onWin();
        else setI(i + 1); 
      }, 1300);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 600);
    }
  };

  return (
    <div className="flex flex-col gap-6 items-center w-full max-w-sm">
      <div className={`bg-white text-slate-800 rounded-[2.5rem] p-8 shadow-2xl text-center font-black text-xl w-full border-4 border-indigo-100 ${shake ? "animate-shake" : ""}`}>
        {q.q}
      </div>

      <div className="grid grid-cols-1 gap-3 w-full">
        {q.options.map((opt, idx) => {
          const right = picked === idx && opt.correct;
          const wrong = picked === idx && !opt.correct;
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              className={`rounded-3xl py-6 px-6 font-black shadow-xl transition-all text-left flex items-center justify-between
                ${right ? "bg-emerald-500 text-white translate-x-2" :
                  wrong ? "bg-rose-500 text-white animate-shake" :
                  "bg-white text-slate-700 hover:bg-slate-50 border-b-8 border-slate-100"}`}
            >
              <span className="font-arabic text-2xl">{opt.label}</span>
              {right && <Check size={24} />}
            </button>
          );
        })}
      </div>
      <GameMascot mood={picked !== null && q.options[picked].correct ? "cheering" : "thinking"} message="You can do it! 🌟" />
    </div>
  );
}

// --- GAME: WUDU MASTER ---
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

export function WuduGame({ onWin }: { onWin: () => void }) {
  const [pool, setPool] = useState<typeof WUDU_STEPS>([]);
  const [order, setOrder] = useState<typeof WUDU_STEPS>([]);
  const [splash, setSplash] = useState<number | null>(null);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setPool([...WUDU_STEPS].sort(() => Math.random() - 0.5));
    setOrder([]);
  }, []);

  const next = order.length + 1;

  const tap = (s: typeof WUDU_STEPS[number]) => {
    if (s.id === next) {
      sfx.correct();
      setSplash(s.id);
      setTimeout(() => setSplash(null), 600);
      setOrder(o => [...o, s]);
      setPool(p => p.filter(x => x.id !== s.id));
      if (next === WUDU_STEPS.length) {
        celebrate();
        setTimeout(() => onWin(), 1800);
      }
    } else {
      sfx.wrong(); setShake(true); setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="flex flex-col gap-4 items-center w-full max-w-sm">
      <div className="rounded-[2.5rem] bg-white text-slate-800 p-6 shadow-2xl w-full border-4 border-indigo-50">
        <p className="text-[10px] font-black text-indigo-400 uppercase mb-4 text-center tracking-widest">Wudu Order</p>
        <div className="flex gap-2 flex-wrap justify-center">
          {WUDU_STEPS.map(s => {
            const done = order.find(o => o.id === s.id);
            const isCurrent = next === s.id;
            return (
              <div key={s.id} className={`w-10 h-10 rounded-xl grid place-items-center text-xs font-black transition-all ${done ? "bg-emerald-500 text-white" : isCurrent ? "bg-indigo-500 text-white animate-pulse" : "bg-slate-100 text-slate-300"}`}>
                {done ? "✓" : s.id}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`grid grid-cols-2 gap-3 w-full ${shake ? "animate-shake" : ""}`}>
        {pool.map(s => (
          <button key={s.id} onClick={() => tap(s)} className="relative rounded-3xl bg-white text-slate-800 shadow-xl py-6 hover:scale-105 active:scale-95 transition-all overflow-hidden border-b-8 border-slate-100">
            <div className="text-6xl mb-2">{s.emoji}</div>
            <div className="font-black text-xs uppercase tracking-tighter">{s.label}</div>
            <div className="font-arabic text-sm text-indigo-500">{s.ar}</div>
            {splash === s.id && <div className="absolute inset-0 grid place-items-center text-6xl animate-pulse bg-blue-500/20">💧</div>}
          </button>
        ))}
      </div>
      <GameMascot mood={pool.length === 0 ? "cheering" : "thinking"} message={pool.length === 0 ? "ما شاء الله! Perfect!" : "What comes next?"} />
    </div>
  );
}
