import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/letter-match")({
  component: LetterMatch,
  head: () => ({ meta: [{ title: "Letter Puzzle — Yalla! Arabic Kids" }] }),
});

// Match Arabic letter to its picture/word
type Pair = { letter: string; emoji: string; word: string };
const POOL: Pair[] = [
  { letter: "أ", emoji: "🦁", word: "أسد" },
  { letter: "ب", emoji: "🚪", word: "باب" },
  { letter: "ت", emoji: "🍎", word: "تفاح" },
  { letter: "ث", emoji: "👕", word: "ثوب" },
  { letter: "ج", emoji: "🐪", word: "جمل" },
  { letter: "ح", emoji: "🐎", word: "حصان" },
  { letter: "خ", emoji: "🍞", word: "خبز" },
  { letter: "د", emoji: "🐔", word: "دجاج" },
  { letter: "ذ", emoji: "🌽", word: "ذرة" },
  { letter: "ر", emoji: "👤", word: "رأس" },
  { letter: "ز", emoji: "🌸", word: "زهرة" },
  { letter: "س", emoji: "🐟", word: "سمك" },
  { letter: "ش", emoji: "☀️", word: "شمس" },
  { letter: "ص", emoji: "🦅", word: "صقر" },
  { letter: "ض", emoji: "💡", word: "ضوء" },
  { letter: "ط", emoji: "✈️", word: "طائرة" },
  { letter: "ظ", emoji: "✉️", word: "ظرف" },
  { letter: "ع", emoji: "👁️", word: "عين" },
  { letter: "غ", emoji: "🦌", word: "غزال" },
  { letter: "ف", emoji: "🐘", word: "فيل" },
  { letter: "ق", emoji: "🌙", word: "قمر" },
  { letter: "ك", emoji: "📖", word: "كتاب" },
  { letter: "ل", emoji: "🥛", word: "لبن" },
  { letter: "م", emoji: "🏫", word: "مدرسة" },
  { letter: "ن", emoji: "⭐", word: "نجمة" },
  { letter: "ه", emoji: "📞", word: "هاتف" },
  { letter: "و", emoji: "🌹", word: "وردة" },
  { letter: "ي", emoji: "✋", word: "يد" },
];

import { motion } from "framer-motion";

function shuffle<T>(arr: T[]) { return [...arr].sort(() => Math.random() - 0.5); }

function LetterMatch() {
  const { addStars, addCoins, addSticker } = useRewards();
  const [round, setRound] = useState(0);
  const totalRounds = 50;
  
  const pairs = useMemo(() => shuffle(POOL).slice(0, 4), [round]);
  const letters = useMemo(() => shuffle(pairs), [pairs]);
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);

  const onSelect = (letter: string) => { sfx.pop(); setSelected(letter); };
  const onDrop = (target: Pair) => {
    if (!selected) return;
    if (selected === target.letter) {
      sfx.correct();
      setMatched(m => {
        const next = { ...m, [target.letter]: true };
        if (Object.keys(next).length === pairs.length) {
          celebrate(); addStars(3); addCoins(15); addSticker(1);
          setTimeout(() => { setMatched({}); setRound(r => r + 1); }, 1400);
        }
        return next;
      });
      setSelected(null);
    } else {
      sfx.wrong();
      setWrong(target.letter);
      setTimeout(() => setWrong(null), 500);
      setSelected(null);
    }
  };

  return (
    <GameShell title="Letter Puzzle" gradient="bg-gradient-sun">
      <div className="flex-1 flex flex-col gap-5">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {round + 1}</span>
            <span>{round + 1} / {totalRounds}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((round + 1) / totalRounds) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <p className="text-center text-[11px] font-black uppercase tracking-widest text-slate-800/60">Tap a letter, then tap its picture!</p>

        {/* Picture targets */}
        <div className="grid grid-cols-2 gap-3">
          {pairs.map(p => {
            const done = matched[p.letter];
            const isWrong = wrong === p.letter;
            return (
              <button
                key={p.letter}
                onClick={() => onDrop(p)}
                className={`relative rounded-3xl bg-white text-foreground shadow-pop py-4 tap-bounce
                  ${done ? "ring-4 ring-green animate-glow" : ""}
                  ${isWrong ? "animate-shake bg-destructive/15" : ""}`}
              >
                <div className="text-5xl">{p.emoji}</div>
                <div className="font-arabic text-xl font-black mt-1">{p.word}</div>
                {done && <span className="absolute top-2 right-2 text-xl">✅</span>}
              </button>
            );
          })}
        </div>

        {/* Letters tray */}
        <div className="rounded-3xl bg-card/90 backdrop-blur p-3 shadow-pop">
          <div className="grid grid-cols-4 gap-2">
            {letters.map(p => {
              const done = matched[p.letter];
              const active = selected === p.letter;
              return (
                <button
                  key={p.letter}
                  disabled={done}
                  onClick={() => onSelect(p.letter)}
                  className={`tap-bounce font-arabic font-black text-3xl rounded-2xl py-3 transition
                    ${done ? "opacity-30 bg-muted text-muted-foreground" :
                      active ? "bg-gradient-primary text-white shadow-glow scale-105" :
                      "bg-yellow text-foreground shadow-pop"}`}
                >
                  {p.letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood="guide" message={selected ? `Where does ${selected} go?` : "Pick a letter to start!"} />
      </div>
    </GameShell>
  );
}
