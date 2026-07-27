import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";
import { motion } from "framer-motion";

export const Route = createFileRoute("/games/shape-shifter")({
  component: ShapeShifter,
  head: () => ({ meta: [{ title: "Shape Shifter — Yalla! Arabic Kids" }] }),
});

type LetterForms = {
  isolated: string;
  initial: string;
  medial: string;
  final: string;
};

type Puzzle = {
  word: string; // The word with the slot, e.g. "___ـيت"
  meaning: string;
  emoji: string;
  correctForm: keyof LetterForms;
  letter: string;
  forms: LetterForms;
};

const PUZZLES: Puzzle[] = [
  {
    word: "ـيت",
    meaning: "House",
    emoji: "🏠",
    correctForm: "initial",
    letter: "ب",
    forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" }
  },
  {
    word: "لـ___ـن",
    meaning: "Milk",
    emoji: "🥛",
    correctForm: "medial",
    letter: "ب",
    forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" }
  },
  {
    word: "أرنـ___",
    meaning: "Rabbit",
    emoji: "🐰",
    correctForm: "final",
    letter: "ب",
    forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" }
  },
  {
    word: "ـفاح",
    meaning: "Apple",
    emoji: "🍎",
    correctForm: "initial",
    letter: "ت",
    forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" }
  },
  {
    word: "كـ___ـاب",
    meaning: "Book",
    emoji: "📖",
    correctForm: "medial",
    letter: "ت",
    forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" }
  },
  {
    word: "بـنـ___",
    meaning: "Girl",
    emoji: "👧",
    correctForm: "final",
    letter: "ت",
    forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" }
  },
  {
    word: "ـمل",
    meaning: "Camel",
    emoji: "🐪",
    correctForm: "initial",
    letter: "ج",
    forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" }
  },
  {
    word: "شـ___ـرة",
    meaning: "Tree",
    emoji: "🌳",
    correctForm: "medial",
    letter: "ج",
    forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" }
  },
  {
    word: "ثلـ___",
    meaning: "Snow",
    emoji: "❄️",
    correctForm: "final",
    letter: "ج",
    forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" }
  },
];

function ShapeShifter() {
  const { addStars, addCoins } = useRewards();
  const [level, setLevel] = useState(0);
  const totalLevels = 50;

  const puzzle = useMemo(() => {
    return PUZZLES[level % PUZZLES.length];
  }, [level]);

  const [picked, setPicked] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const onPick = (key: string) => {
    sfx.pop();
    setPicked(key);
    if (key === puzzle.correctForm) {
      sfx.correct(); celebrate(); addStars(3); addCoins(15);
      setTimeout(() => { setPicked(null); setLevel(l => l + 1); }, 1500);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 600);
    }
  };

  return (
    <GameShell title="Shape Shifter" gradient="bg-gradient-primary">
      <div className="flex-1 flex flex-col gap-6">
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

        <div className="flex flex-col items-center gap-6 py-4">
          <div className={`bg-white rounded-[2.5rem] p-8 shadow-pop w-full max-w-sm text-center relative ${shake ? "animate-shake" : "animate-pop-in"}`}>
            <div className="text-6xl mb-4">{puzzle.emoji}</div>
            <div className="font-arabic font-black text-5xl text-slate-800 flex justify-center items-center gap-2">
              <span className="opacity-100">{puzzle.word.replace("___", "___")}</span>
            </div>
            <p className="mt-4 text-purple-600 font-black uppercase tracking-widest text-sm">{puzzle.meaning}</p>
          </div>

          <p className="text-white font-black text-lg uppercase tracking-widest drop-shadow-md text-center">
            Which form of <span className="text-yellow text-2xl font-arabic">{puzzle.letter}</span> fits here?
          </p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {Object.entries(puzzle.forms).map(([key, value]) => {
              const isCorrect = picked === key && key === puzzle.correctForm;
              const isWrong = picked === key && key !== puzzle.correctForm;
              
              return (
                <button
                  key={key}
                  onClick={() => onPick(key)}
                  className={`aspect-square rounded-[2rem] bg-white shadow-pop flex flex-col items-center justify-center p-4 transition-all
                    ${isCorrect ? "ring-8 ring-green-400 scale-95" : ""}
                    ${isWrong ? "bg-red-50 ring-8 ring-red-400" : ""}
                  `}
                >
                  <div className="font-arabic font-black text-5xl text-slate-800">{value}</div>
                  <div className="mt-2 text-[10px] font-black uppercase text-slate-400">{key}</div>
                  {isCorrect && <span className="absolute top-2 right-2 text-2xl">✅</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood={picked === puzzle.correctForm ? "cheer" : "guide"} message="Arabic letters change shape! Can you pick the right one? ✨" />
      </div>
    </GameShell>
  );
}
