import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/match-letters")({
  component: MatchLetters,
  head: () => ({ meta: [{ title: "Match Letters — Yalla! Arabic Kids" }] }),
});

// Memory-style: match Arabic letter blocks (isolated to initial form pair)
const ALPHABET = ["أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
const NUMBERS = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠", "١١", "١٢", "١٣", "١٤", "١٥", "١٦", "١٧", "١٨", "١٩", "٢٠"];
const PAIRS = [
  { ar: "أ", emoji: "🦁" }, { ar: "ب", emoji: "🚪" }, { ar: "ت", emoji: "🍎" }, { ar: "ث", emoji: "👕" },
  { ar: "ج", emoji: "🐪" }, { ar: "ح", emoji: "🐎" }, { ar: "خ", emoji: "🍞" }, { ar: "د", emoji: "🐔" },
  { ar: "ذ", emoji: "🌽" }, { ar: "ر", emoji: "👤" }, { ar: "ز", emoji: "🌸" }, { ar: "س", emoji: "🐟" },
  { ar: "ش", emoji: "☀️" }, { ar: "ص", emoji: "🦅" }, { ar: "ض", emoji: "💡" }, { ar: "ط", emoji: "✈️" },
  { ar: "ظ", emoji: "✉️" }, { ar: "ع", emoji: "👁️" }, { ar: "غ", emoji: "🦌" }, { ar: "ف", emoji: "🐘" }
];

import { motion } from "framer-motion";

type Card = { id: number; key: string; label: string; flipped: boolean; matched: boolean; isEmoji: boolean };

function build(level: number): Card[] {
  const numPairs = 10; // Always 20 cards
  const cards: Card[] = [];
  let id = 0;

  if (level < 15) {
    // Level 1-15: Alphabet to Alphabet
    const pool = [...ALPHABET].sort(() => Math.random() - 0.5).slice(0, numPairs);
    pool.forEach(p => {
      cards.push({ id: id++, key: p, label: p, flipped: false, matched: false, isEmoji: false });
      cards.push({ id: id++, key: p, label: p, flipped: false, matched: false, isEmoji: false });
    });
  } else if (level < 30) {
    // Level 16-30: Arabic Numbers
    const pool = [...NUMBERS].sort(() => Math.random() - 0.5).slice(0, numPairs);
    pool.forEach(p => {
      cards.push({ id: id++, key: p, label: p, flipped: false, matched: false, isEmoji: false });
      cards.push({ id: id++, key: p, label: p, flipped: false, matched: false, isEmoji: false });
    });
  } else {
    // Level 31-50: Animals/Flowers to Alphabet
    const pool = [...PAIRS].sort(() => Math.random() - 0.5).slice(0, numPairs);
    pool.forEach(p => {
      cards.push({ id: id++, key: p.ar, label: p.ar, flipped: false, matched: false, isEmoji: false });
      cards.push({ id: id++, key: p.ar, label: p.emoji, flipped: false, matched: false, isEmoji: true });
    });
  }

  return cards.sort(() => Math.random() - 0.5);
}

function MatchLetters() {
  const { addStars, addCoins } = useRewards();
  const [level, setLevel] = useState(0);
  const totalLevels = 50;
  const [cards, setCards] = useState<Card[]>(() => build(0));
  const [open, setOpen] = useState<number[]>([]);
  const won = useMemo(() => cards.every(c => c.matched), [cards]);

  useEffect(() => {
    setCards(build(level));
  }, [level]);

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

  useEffect(() => {
    if (won) {
      celebrate();
      addStars(5);
      addCoins(15);
    }
  }, [won]);

  const flip = (idx: number) => {
    if (open.length === 2) return;
    if (cards[idx].flipped || cards[idx].matched) return;
    sfx.pop();
    setCards(cs => cs.map((c, i) => (i === idx ? { ...c, flipped: true } : c)));
    setOpen(o => [...o, idx]);
  };

  return (
    <GameShell title="Match Letters" gradient="bg-gradient-primary">
      <div className="flex-1 flex flex-col gap-5">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {level + 1}</span>
            <span>{level + 1} / {totalLevels}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((level + 1) / totalLevels) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <div className={`grid ${cards.length > 16 ? "grid-cols-4" : cards.length > 8 ? "grid-cols-4" : "grid-cols-4"} gap-2`}>
          {cards.map((c, i) => {
            const show = c.flipped || c.matched;
            return (
              <motion.button
                layout
                key={c.id}
                onClick={() => flip(i)}
                className={`aspect-square rounded-2xl shadow-pop font-black transition-all flex items-center justify-center
                  ${show
                    ? `bg-white text-slate-800 ${c.matched ? "ring-4 ring-green-400 bg-green-50 scale-95" : ""}`
                    : "bg-gradient-sun text-slate-800"}
                `}
              >
                <span className={show ? (c.isEmoji ? "text-3xl" : "font-arabic text-3xl") : "text-xl opacity-40"}>
                  {show ? c.label : "❓"}
                </span>
              </motion.button>
            );
          })}
        </div>

        {won && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setLevel(l => l + 1)}
            className="self-center mt-3 px-8 py-4 rounded-[2rem] bg-yellow text-slate-800 font-black shadow-pop tap-bounce border-2 border-white/40"
          >
            🎉 Next Level!
          </motion.button>
        )}
      </div>

      <div className="mt-4">
        <Mascot mood={won ? "cheer" : "guide"} message={won ? "MashaAllah! You won! 🌟" : "Find the matching letters! ✨"} />
      </div>
    </GameShell>
  );
}
