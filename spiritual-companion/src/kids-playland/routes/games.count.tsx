import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/count")({
  component: CountObjects,
  head: () => ({ meta: [{ title: "Count the Objects — Yalla! Arabic Kids" }] }),
});

const OBJECTS = ["🍎", "⭐", "🎈", "🐥", "🍩", "🌸", "🐢", "🦋", "🚗", "🧸", "⚽", "🍭", "🍦", "🌈", "🦋", "🍄"];
const AR_NUM = [
  "", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠",
  "١١", "١٢", "١٣", "١٤", "١٥", "١٦", "١٧", "١٨", "١٩", "٢٠",
  "٢١", "٢٢", "٢٣", "٢٤", "٢٥", "٢٦", "٢٧", "٢٨", "٢٩", "٣٠",
  "٣١", "٣٢", "٣٣", "٣٤", "٣٥", "٣٦", "٣٧", "٣٨", "٣٩", "٤٠",
  "٤١", "٤٢", "٤٣", "٤٤", "٤٥", "٤٦", "٤٧", "٤٨", "٤٩", "٥٠"
];

import { motion } from "framer-motion";

function CountObjects() {
  const { addStars, addCoins } = useRewards();
  const [round, setRound] = useState(0);
  const totalRounds = 50;
  
  const { obj, count, choices } = useMemo(() => {
    const obj = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    // Progressive difficulty: 
    // Round 0-10: count 2-10
    // Round 11-30: count 10-30
    // Round 31-50: count 20-50
    let min = 2, max = 10;
    if (round > 30) { min = 20; max = 50; }
    else if (round > 10) { min = 10; max = 30; }
    
    const count = min + Math.floor(Math.random() * (max - min + 1));
    const set = new Set<number>([count]);
    while (set.size < 4) {
      const spread = Math.max(5, Math.floor(count / 3));
      const alt = Math.max(1, count - spread + Math.floor(Math.random() * (spread * 2 + 1)));
      if (alt <= 50) set.add(alt);
    }
    const choices = [...set].sort((a, b) => a - b);
    return { obj, count, choices };
  }, [round]);

  const [picked, setPicked] = useState<number | null>(null);
  const [shake, setShake] = useState(false);

  const onPick = (n: number) => {
    sfx.pop(); setPicked(n);
    if (n === count) {
      sfx.correct(); celebrate(); addStars(1); addCoins(5);
      setTimeout(() => { setPicked(null); setRound(r => r + 1); }, 1300);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 500);
    }
  };

  return (
    <GameShell title="Count the Objects" gradient="bg-gradient-grass">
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

        <div className={`bg-white text-slate-800 rounded-3xl p-6 shadow-pop border-2 border-white/20 ${shake ? "animate-shake" : "animate-pop-in"}`}>
          <p className="text-[10px] font-black uppercase tracking-widest text-purple-500 mb-3 text-center">How many {obj} do you see?</p>
          <div className="flex flex-wrap justify-center gap-2 min-h-[120px] items-center px-4">
            {Array.from({ length: count }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: (i % 20) * 0.02 }}
                className={`${count > 25 ? "text-2xl" : "text-4xl"} animate-float-soft`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {obj}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {choices.map(n => {
            const right = picked === n && n === count;
            const wrong = picked === n && n !== count;
            return (
              <button
                key={n}
                onClick={() => onPick(n)}
                className={`rounded-2xl py-5 font-extrabold text-3xl shadow-pop tap-bounce
                  ${right ? "bg-green text-white animate-glow" :
                    wrong ? "bg-destructive text-white animate-shake" :
                    "bg-yellow text-foreground"}`}
              >
                <div>{n}</div>
                <div className="font-arabic text-base opacity-70">{AR_NUM[n]}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood="guide" message="Count and tap the number!" />
      </div>
    </GameShell>
  );
}
