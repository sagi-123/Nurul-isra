import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";
import { motion } from "framer-motion";

export const Route = createFileRoute("/games/sound-match")({
  component: SoundMatch,
  head: () => ({ meta: [{ title: "Sound Match — Yalla! Arabic Kids" }] }),
});

type Option = { label: string; sound: string; emoji: string };

const ALPHABET: Option[] = [
  { label: "أ", sound: "1", emoji: "🦁" },
  { label: "ب", sound: "2", emoji: "🏠" },
  { label: "ت", sound: "3", emoji: "🍎" },
  { label: "ث", sound: "4", emoji: "👕" },
  { label: "ج", sound: "5", emoji: "🐪" },
  { label: "ح", sound: "6", emoji: "🐎" },
  { label: "خ", sound: "7", emoji: "🍞" },
  { label: "د", sound: "8", emoji: "🐔" },
  { label: "ذ", sound: "9", emoji: "🌽" },
  { label: "ر", sound: "10", emoji: "👤" },
  { label: "ز", sound: "11", emoji: "🌸" },
  { label: "س", sound: "12", emoji: "🐟" },
  { label: "ش", sound: "13", emoji: "☀️" },
  { label: "ص", sound: "14", emoji: "🦅" },
  { label: "ض", sound: "15", emoji: "💡" },
  { label: "ط", sound: "16", emoji: "✈️" },
  { label: "ظ", sound: "17", emoji: "✉️" },
  { label: "ع", sound: "18", emoji: "👁️" },
  { label: "غ", sound: "19", emoji: "🦌" },
  { label: "ف", sound: "20", emoji: "🐘" },
  { label: "ق", sound: "21", emoji: "🌙" },
  { label: "ك", sound: "22", emoji: "📖" },
  { label: "ل", sound: "23", emoji: "🥛" },
  { label: "م", sound: "24", emoji: "🏫" },
  { label: "ن", sound: "25", emoji: "⭐" },
  { label: "ه", sound: "26", emoji: "📞" },
  { label: "و", sound: "27", emoji: "🌹" },
  { label: "ي", sound: "28", emoji: "✋" },
];

function playLocalSound(id: string) {
  const audio = new Audio(`/k${id}.mp3`);
  audio.play().catch(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const ut = new SpeechSynthesisUtterance(ALPHABET[parseInt(id)-1].label);
      ut.lang = "ar-SA";
      window.speechSynthesis.speak(ut);
    }
  });
}

function SoundMatch() {
  const { addStars, addCoins } = useRewards();
  const [level, setLevel] = useState(0);
  const totalLevels = 50;

  const { correct, choices } = useMemo(() => {
    const shuffled = [...ALPHABET].sort(() => Math.random() - 0.5);
    const correct = shuffled[0];
    const choices = shuffled.slice(0, 4).sort(() => Math.random() - 0.5);
    return { correct, choices };
  }, [level]);

  const [picked, setPicked] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => playLocalSound(correct.sound), 800);
    return () => clearTimeout(timer);
  }, [correct]);

  const onPick = (opt: Option) => {
    sfx.pop();
    setPicked(opt.label);
    if (opt.label === correct.label) {
      sfx.correct(); celebrate(); addStars(3); addCoins(15);
      setTimeout(() => { setPicked(null); setLevel(l => l + 1); }, 1500);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 600);
    }
  };

  return (
    <GameShell title="Sound Match" gradient="bg-gradient-sun">
      <div className="flex-1 flex flex-col gap-6">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {level + 1}</span>
            <span>{level + 1} / {totalLevels}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10 shadow-inner">
            <motion.div 
              className="h-full bg-gradient-to-r from-yellow-300 to-white"
              initial={{ width: 0 }}
              animate={{ width: `${((level + 1) / totalLevels) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 py-4">
          <div className="relative group">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => playLocalSound(correct.sound)}
              className="w-36 h-36 rounded-full bg-white shadow-pop flex items-center justify-center text-7xl transition-all border-8 border-yellow-400 relative z-10"
            >
              🔊
            </motion.button>
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-yellow-400/30 rounded-full -z-0"
            />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-800 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-pop whitespace-nowrap z-20">
              TAP TO HEAR
            </div>
          </div>
          
          <div className="text-center">
            <h3 className="text-white font-black text-2xl uppercase tracking-widest drop-shadow-lg mb-1">
              Listen carefully!
            </h3>
            <p className="text-white/80 font-bold text-sm italic">
              Which letter do you hear?
            </p>
          </div>

          <div className={`grid grid-cols-2 gap-4 w-full max-w-sm ${shake ? "animate-shake" : ""}`}>
            {choices.map(opt => {
              const isCorrect = picked === opt.label && opt.label === correct.label;
              const isWrong = picked === opt.label && opt.label !== correct.label;
              
              return (
                <button
                  key={opt.label}
                  disabled={picked !== null}
                  onClick={() => onPick(opt)}
                  className={`relative aspect-square rounded-[2.5rem] bg-white shadow-pop flex flex-col items-center justify-center p-4 transition-all hover:-translate-y-1 active:translate-y-1
                    ${isCorrect ? "ring-8 ring-green-400 bg-green-50 scale-95" : ""}
                    ${isWrong ? "bg-red-50 ring-8 ring-red-400" : ""}
                  `}
                >
                  <div className="text-5xl mb-2 grayscale-[0.5] opacity-50">{opt.emoji}</div>
                  <div className="font-arabic font-black text-4xl text-slate-800">{opt.label}</div>
                  {isCorrect && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1.5 }}
                      className="absolute inset-0 flex items-center justify-center text-5xl pointer-events-none"
                    >
                      ✅
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood={picked === correct.label ? "cheer" : "guide"} message={picked === correct.label ? "Mashallah! You found it! ✨" : "Listen to the sound and pick the matching letter! 👂"} />
      </div>
    </GameShell>
  );
}
