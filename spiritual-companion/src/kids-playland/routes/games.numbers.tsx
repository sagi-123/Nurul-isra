import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/numbers")({
  component: NumbersLesson,
  head: () => ({ meta: [{ title: "Learn Arabic Numbers — Yalla! Arabic Kids" }] }),
});

type NumItem = {
  digit: number;
  ar: string;       // Arabic-Indic digit
  word: string;     // Arabic word
  latin: string;    // Transliteration
  emoji: string;    // Visual count
  color: string;    // Tailwind gradient class
};

const NUMBERS: NumItem[] = [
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
  { digit: 11,ar: "١١",word: "أحد عشر", latin: "Ahad 'Ashar", emoji: "🚀", color: "bg-gradient-grass" },
  { digit: 12,ar: "١٢",word: "اثنا عشر", latin: "Ithna 'Ashar", emoji: "🚲", color: "bg-gradient-candy" },
  { digit: 13,ar: "١٣",word: "ثلاثة عشر", latin: "Thalatha 'Ashar", emoji: "🍦", color: "bg-gradient-primary" },
  { digit: 14,ar: "١٤",word: "أربعة عشر", latin: "Arba'a 'Ashar", emoji: "🎨", color: "bg-gradient-sun" },
  { digit: 15,ar: "١٥",word: "خمسة عشر", latin: "Khamsa 'Ashar", emoji: "🏀", color: "bg-gradient-grass" },
  { digit: 16,ar: "١٦",word: "ستة عشر", latin: "Sitta 'Ashar", emoji: "🎸", color: "bg-gradient-candy" },
  { digit: 17,ar: "١٧",word: "سبعة عشر", latin: "Sab'a 'Ashar", emoji: "🚜", color: "bg-gradient-primary" },
  { digit: 18,ar: "١٨",word: "ثمانية عشر", latin: "Thamaniya 'Ashar", emoji: "🚁", color: "bg-gradient-sun" },
  { digit: 19,ar: "١٩",word: "تسعة عشر", latin: "Tis'a 'Ashar", emoji: "🛸", color: "bg-gradient-grass" },
  { digit: 20,ar: "٢٠",word: "عشرون", latin: "Ishrun", emoji: "💎", color: "bg-gradient-candy" },
  { digit: 21,ar: "٢١",word: "واحد وعشرون", latin: "Wahid wa-'Ishrun", emoji: "🍒", color: "bg-gradient-primary" },
  { digit: 22,ar: "٢٢",word: "اثنان وعشرون", latin: "Ithnan wa-'Ishrun", emoji: "🍬", color: "bg-gradient-sun" },
  { digit: 23,ar: "٢٣",word: "ثلاثة وعشرون", latin: "Thalatha wa-'Ishrun", emoji: "🍪", color: "bg-gradient-grass" },
  { digit: 24,ar: "٢٤",word: "أربعة وعشرون", latin: "Arba'a wa-'Ishrun", emoji: "🍩", color: "bg-gradient-candy" },
  { digit: 25,ar: "٢٥",word: "خمسة وعشرون", latin: "Khamsa wa-'Ishrun", emoji: "🥧", color: "bg-gradient-primary" },
  { digit: 26,ar: "٢٦",word: "ستة وعشرون", latin: "Sitta wa-'Ishrun", emoji: "🍮", color: "bg-gradient-sun" },
  { digit: 27,ar: "٢٧",word: "سبعة وعشرون", latin: "Sab'a wa-'Ishrun", emoji: "🍰", color: "bg-gradient-grass" },
  { digit: 28,ar: "٢٨",word: "ثمانية وعشرون", latin: "Thamaniya wa-'Ishrun", emoji: "🍦", color: "bg-gradient-candy" },
  { digit: 29,ar: "٢٩",word: "تسعة وعشرون", latin: "Tis'a wa-'Ishrun", emoji: "🍧", color: "bg-gradient-primary" },
  { digit: 30,ar: "٣٠",word: "ثلاثون", latin: "Thalathun", emoji: "🦁", color: "bg-gradient-sun" },
  { digit: 31,ar: "٣١",word: "واحد وثلاثون", latin: "Wahid wa-Thalathun", emoji: "🐯", color: "bg-gradient-grass" },
  { digit: 32,ar: "٣٢",word: "اثنان وثلاثون", latin: "Ithnan wa-Thalathun", emoji: "🦒", color: "bg-gradient-candy" },
  { digit: 33,ar: "٣٣",word: "ثلاثة وثلاثون", latin: "Thalatha wa-Thalathun", emoji: "🦓", color: "bg-gradient-primary" },
  { digit: 34,ar: "٣٤",word: "أربعة وثلاثون", latin: "Arba'a wa-Thalathun", emoji: "🐘", color: "bg-gradient-sun" },
  { digit: 35,ar: "٣٥",word: "خمسة وثلاثون", latin: "Khamsa wa-Thalathun", emoji: "🦛", color: "bg-gradient-grass" },
  { digit: 36,ar: "٣٦",word: "ستة وثلاثون", latin: "Sitta wa-Thalathun", emoji: "🐪", color: "bg-gradient-candy" },
  { digit: 37,ar: "٣٧",word: "سبعة وثلاثون", latin: "Sab'a wa-Thalathun", emoji: "🦘", color: "bg-gradient-primary" },
  { digit: 38,ar: "٣٨",word: "ثمانية وثلاثون", latin: "Thamaniya wa-Thalathun", emoji: "🦌", color: "bg-gradient-sun" },
  { digit: 39,ar: "٣٩",word: "تسعة وثلاثون", latin: "Tis'a wa-Thalathun", emoji: "🐆", color: "bg-gradient-grass" },
  { digit: 40,ar: "٤٠",word: "أربعون", latin: "Arba'un", emoji: "🐳", color: "bg-gradient-candy" },
  { digit: 41,ar: "٤١",word: "واحد وأربعون", latin: "Wahid wa-Arba'un", emoji: "🐬", color: "bg-gradient-primary" },
  { digit: 42,ar: "٤٢",word: "اثنان وأربعون", latin: "Ithnan wa-Arba'un", emoji: "🐙", color: "bg-gradient-sun" },
  { digit: 43,ar: "٤٣",word: "ثلاثة وأربعون", latin: "Thalatha wa-Arba'un", emoji: "🦑", color: "bg-gradient-grass" },
  { digit: 44,ar: "٤٤",word: "أربعة وأربعون", latin: "Arba'a wa-Arba'un", emoji: "🦞", color: "bg-gradient-candy" },
  { digit: 45,ar: "٤٥",word: "خمسة وأربعون", latin: "Khamsa wa-Arba'un", emoji: "🦀", color: "bg-gradient-primary" },
  { digit: 46,ar: "٤٦",word: "ستة وأربعون", latin: "Sitta wa-Arba'un", emoji: "🐡", color: "bg-gradient-sun" },
  { digit: 47,ar: "٤٧",word: "سبعة وأربعون", latin: "Sab'a wa-Arba'un", emoji: "🐠", color: "bg-gradient-grass" },
  { digit: 48,ar: "٤٨",word: "ثمانية وأربعون", latin: "Thamaniya wa-Arba'un", emoji: "🦈", color: "bg-gradient-candy" },
  { digit: 49,ar: "٤٩",word: "تسعة وأربعون", latin: "Tis'a wa-Arba'un", emoji: "🦕", color: "bg-gradient-primary" },
  { digit: 50,ar: "٥٠",word: "خمسون", latin: "Khamsun", emoji: "🦖", color: "bg-gradient-sun" },
];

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

function NumbersLesson() {
  const { addStars, addCoins } = useRewards();
  const [idx, setIdx] = useState(0);
  const [learned, setLearned] = useState<Set<number>>(new Set());
  const item = NUMBERS[idx];

  const onTap = () => {
    sfx.sparkle();
    speak(item.word);
  };

  const next = () => {
    sfx.pop();
    if (!learned.has(item.digit)) {
      const ns = new Set(learned); ns.add(item.digit); setLearned(ns);
      addStars(1); addCoins(2);
      celebrate();
    }
    setIdx((i) => (i + 1) % NUMBERS.length);
  };

  const prev = () => { sfx.pop(); setIdx((i) => (i - 1 + NUMBERS.length) % NUMBERS.length); };

  return (
    <GameShell title="Learn Arabic Numbers" subtitle="Tap the card to hear it!" gradient="bg-gradient-candy">
      <div className="flex-1 flex flex-col gap-4">
        {/* Progress Bar & Counter */}
        <div className="px-4">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Progress</span>
            <span>{idx + 1} / {NUMBERS.length}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((idx + 1) / NUMBERS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        {/* Big learning card */}
        <button
          key={item.digit}
          onClick={onTap}
          className={`${item.color} rounded-3xl shadow-toy p-6 text-white tap-bounce animate-pop-in flex flex-col items-center gap-3`}
        >
          <div className="font-arabic text-[7rem] leading-none drop-shadow animate-float-soft">
            {item.ar}
          </div>
          <div className="font-arabic text-3xl font-extrabold drop-shadow">{item.word}</div>
          <div className="text-sm font-extrabold uppercase tracking-widest opacity-90">
            {item.latin} · {item.digit}
          </div>
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold bg-white/25 backdrop-blur px-3 py-1.5 rounded-full">
            🔊 Tap to hear
          </div>
        </button>

        {/* Visual count */}
        <div className="bg-white text-slate-800 rounded-3xl p-4 shadow-pop">
          <p className="text-[10px] font-black uppercase tracking-widest text-purple-500 mb-3 text-center">
            Count with Zaki
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 min-h-[60px] items-center px-2">
            {Array.from({ length: item.digit }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: (i % 20) * 0.02 }}
                className={`${item.digit > 20 ? "text-xl" : "text-3xl"} animate-float-soft`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {item.emoji}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={prev}
            className="rounded-2xl py-4 font-extrabold text-base bg-white/20 backdrop-blur text-white shadow-pop tap-bounce"
          >
            ◀ Back
          </button>
          <button
            onClick={next}
            className="rounded-2xl py-4 font-extrabold text-base bg-yellow text-foreground shadow-pop tap-bounce animate-glow"
          >
            Next ▶
          </button>
        </div>
      </div>

      <div className="mt-4">
        <Mascot
          mood={learned.size === NUMBERS.length ? "cheer" : "guide"}
          message={
            learned.size === NUMBERS.length
              ? "Mashallah! You learned them all! 🎉"
              : `Say it with me: ${item.word}!`
          }
        />
      </div>
    </GameShell>
  );
}
