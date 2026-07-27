import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/missing-letter")({
  component: MissingLetter,
  head: () => ({ meta: [{ title: "Missing Letter — Yalla! Arabic Kids" }] }),
});

type Q = { word: string; missingIdx: number; correct: string; choices: string[]; en: string };
const QUESTIONS: Q[] = [
  { word: "قمر", missingIdx: 1, correct: "م", choices: ["م", "ب", "س", "ل"], en: "Moon" },
  { word: "شمس", missingIdx: 0, correct: "ش", choices: ["ش", "ت", "ج", "ك"], en: "Sun" },
  { word: "كتاب", missingIdx: 2, correct: "ا", choices: ["ا", "ن", "ر", "ع"], en: "Book" },
  { word: "بيت", missingIdx: 1, correct: "ي", choices: ["ي", "د", "ز", "ف"], en: "House" },
  { word: "تفاح", missingIdx: 2, correct: "ا", choices: ["ا", "ه", "خ", "ط"], en: "Apple" },
  { word: "أسد", missingIdx: 1, correct: "س", choices: ["س", "ش", "ص", "ض"], en: "Lion" },
  { word: "جمل", missingIdx: 1, correct: "م", choices: ["م", "ن", "ل", "ر"], en: "Camel" },
  { word: "حصان", missingIdx: 2, correct: "ا", choices: ["ا", "و", "ي", "ل"], en: "Horse" },
  { word: "قطة", missingIdx: 1, correct: "ط", choices: ["ط", "د", "ت", "ض"], en: "Cat" },
  { word: "كلب", missingIdx: 1, correct: "ل", choices: ["ل", "م", "ن", "ك"], en: "Dog" },
  { word: "موز", missingIdx: 1, correct: "و", choices: ["و", "ا", "ي", "ر"], en: "Banana" },
  { word: "عنب", missingIdx: 1, correct: "ن", choices: ["ن", "ب", "ت", "ث"], en: "Grapes" },
  { word: "زهرة", missingIdx: 1, correct: "ه", choices: ["ه", "ح", "خ", "ع"], en: "Flower" },
  { word: "شجرة", missingIdx: 1, correct: "ج", choices: ["ج", "ح", "خ", "ق"], en: "Tree" },
  { word: "سيارة", missingIdx: 1, correct: "ي", choices: ["ي", "ا", "و", "ب"], en: "Car" },
  { word: "طائرة", missingIdx: 1, correct: "ا", choices: ["ا", "و", "ي", "ه"], en: "Plane" },
  { word: "سفينة", missingIdx: 2, correct: "ي", choices: ["ي", "ا", "و", "ن"], en: "Ship" },
  { word: "مدرسة", missingIdx: 2, correct: "ر", choices: ["ر", "ز", "د", "ذ"], en: "School" },
  { word: "معلم", missingIdx: 2, correct: "ل", choices: ["ل", "م", "ن", "ر"], en: "Teacher" },
  { word: "طالب", missingIdx: 1, correct: "ا", choices: ["ا", "و", "ي", "ل"], en: "Student" },
  { word: "قلم", missingIdx: 1, correct: "ل", choices: ["ل", "م", "ن", "ر"], en: "Pen" },
  { word: "ورقة", missingIdx: 1, correct: "ر", choices: ["ر", "ز", "و", "د"], en: "Paper" },
  { word: "باب", missingIdx: 1, correct: "ا", choices: ["ا", "و", "ي", "ب"], en: "Door" },
  { word: "نافذة", missingIdx: 1, correct: "ا", choices: ["ا", "و", "ي", "ن"], en: "Window" },
  { word: "كرسي", missingIdx: 1, correct: "ر", choices: ["ر", "ز", "د", "ذ"], en: "Chair" },
  { word: "طاولة", missingIdx: 1, correct: "ا", choices: ["ا", "و", "ي", "ط"], en: "Table" },
  { word: "سرير", missingIdx: 1, correct: "ر", choices: ["ر", "ز", "د", "ذ"], en: "Bed" },
  { word: "خزانة", missingIdx: 1, correct: "ز", choices: ["ز", "ر", "د", "ذ"], en: "Cupboard" },
  { word: "مطبخ", missingIdx: 1, correct: "ط", choices: ["ط", "د", "ت", "ض"], en: "Kitchen" },
  { word: "حمام", missingIdx: 1, correct: "م", choices: ["م", "ن", "ل", "ر"], en: "Bathroom" },
  { word: "يد", missingIdx: 1, correct: "د", choices: ["د", "ر", "ز", "ب"], en: "Hand" },
  { word: "رجل", missingIdx: 1, correct: "ج", choices: ["ج", "ح", "خ", "ل"], en: "Leg" },
  { word: "عين", missingIdx: 1, correct: "ي", choices: ["ي", "ا", "و", "ن"], en: "Eye" },
  { word: "أذن", missingIdx: 1, correct: "ذ", choices: ["ذ", "د", "ز", "ر"], en: "Ear" },
  { word: "أنف", missingIdx: 1, correct: "ن", choices: ["ن", "ب", "ت", "ث"], en: "Nose" },
  { word: "فم", missingIdx: 1, correct: "م", choices: ["م", "ن", "ل", "ب"], en: "Mouth" },
  { word: "قلب", missingIdx: 1, correct: "ل", choices: ["ل", "م", "ن", "ر"], en: "Heart" },
  { word: "أبيض", missingIdx: 2, correct: "ي", choices: ["ي", "ا", "و", "ض"], en: "White" },
  { word: "أسود", missingIdx: 2, correct: "و", choices: ["و", "ا", "ي", "د"], en: "Black" },
  { word: "أحمر", missingIdx: 2, correct: "م", choices: ["م", "ن", "ل", "ر"], en: "Red" },
  { word: "أزرق", missingIdx: 2, correct: "ر", choices: ["ر", "ز", "د", "ذ"], en: "Blue" },
  { word: "أخضر", missingIdx: 2, correct: "ض", choices: ["ض", "ص", "ط", "ظ"], en: "Green" },
  { word: "أصفر", missingIdx: 2, correct: "ف", choices: ["ف", "ق", "ب", "ت"], en: "Yellow" },
  { word: "كبير", missingIdx: 1, correct: "ب", choices: ["ب", "ت", "ث", "ن"], en: "Big" },
  { word: "صغير", missingIdx: 1, correct: "غ", choices: ["غ", "ع", "ف", "ق"], en: "Small" },
  { word: "طويل", missingIdx: 1, correct: "و", choices: ["و", "ا", "ي", "ل"], en: "Tall" },
  { word: "قصير", missingIdx: 1, correct: "ص", choices: ["ص", "ض", "س", "ش"], en: "Short" },
  { word: "سعيد", missingIdx: 1, correct: "ع", choices: ["ع", "غ", "ح", "خ"], en: "Happy" },
  { word: "حزين", missingIdx: 1, correct: "ز", choices: ["ز", "ر", "د", "ذ"], en: "Sad" },
  { word: "نجم", missingIdx: 1, correct: "ج", choices: ["ج", "ح", "خ", "م"], en: "Star" },
];

import { motion } from "framer-motion";

function MissingLetter() {
  const { addStars, addCoins } = useRewards();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const q = QUESTIONS[i];

  const display = useMemo(() => {
    const chars = q.word.split("");
    chars[q.missingIdx] = picked === q.correct ? q.correct : "_";
    return chars;
  }, [q, picked]);

  const onPick = (c: string) => {
    sfx.pop();
    setPicked(c);
    if (c === q.correct) {
      sfx.correct(); celebrate(); addStars(1); addCoins(5);
      setTimeout(() => { setPicked(null); setI((i + 1) % QUESTIONS.length); }, 1400);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 500);
    }
  };

  const correct = picked === q.correct;

  return (
    <GameShell title="Missing Letter" gradient="bg-gradient-primary">
      <div className="flex-1 flex flex-col gap-6">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {i + 1}</span>
            <span>{i + 1} / {QUESTIONS.length}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((i + 1) / QUESTIONS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6">
        <div className={`bg-white text-foreground rounded-3xl px-6 py-8 shadow-pop ${shake ? "animate-shake" : "animate-pop-in"}`}>
          <p className="text-xs font-extrabold text-purple uppercase text-center mb-2">Find the missing letter</p>
          <div className="flex flex-row-reverse justify-center gap-2 font-arabic text-6xl font-black">
            {display.map((c, idx) => (
              <span
                key={idx}
                className={
                  idx === q.missingIdx
                    ? `inline-grid place-items-center w-16 h-16 rounded-2xl border-4 border-dashed ${correct ? "border-green bg-green/20 animate-glow" : "border-pink"}`
                    : ""
                }
              >
                {c}
              </span>
            ))}
          </div>
          <p className="text-center text-sm font-bold text-muted-foreground mt-2">{q.en}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
          {q.choices.map(c => (
            <button
              key={c}
              onClick={() => onPick(c)}
              className={`tap-bounce rounded-3xl py-5 text-4xl font-arabic font-black bg-white text-foreground shadow-pop ${picked === c && c === q.correct ? "ring-4 ring-yellow animate-glow" : ""} ${picked === c && c !== q.correct ? "bg-destructive text-white" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>

      <div className="mt-4">
        <Mascot mood={correct ? "cheer" : "guide"} message={correct ? "أحسنت! Awesome!" : "Tap the right letter ✨"} />
      </div>
    </GameShell>
  );
}
