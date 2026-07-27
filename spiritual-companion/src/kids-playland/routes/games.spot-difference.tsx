import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/spot-difference")({
  component: SpotDifference,
  head: () => ({ meta: [{ title: "Spot the Differences — Yalla! Arabic Kids" }] }),
});

type Item = { id: number; emoji: string; altEmoji: string; left: number; top: number };

const THEMES = [
  { name: "Nature 🌸", pool: ["🌸", "🌼", "🍄", "🌳", "🍃", "🦋", "🐞", "🐛", "🐝", "🐌"] },
  { name: "Party 🎈", pool: ["🎈", "🎉", "🎁", "🍰", "🍭", "🍩", "🍦", "🧁", "🍬", "🍫"] },
  { name: "Ocean 🌊", pool: ["🐳", "🐙", "🦀", "🐠", "🐢", "🐬", "🐚", "🧜‍♀️", "🚢", "🏝️"] },
  { name: "Space 🚀", pool: ["🚀", "👨‍🚀", "🛸", "🪐", "⭐", "🌙", "☄️", "👽", "🛰️", "🌞"] },
  { name: "Farm 🚜", pool: ["🚜", "🐥", "🐮", "🐷", "🐑", "🐎", "🐓", "🌾", "🍎", "🏠"] },
];

import { motion } from "framer-motion";

function buildScene(level: number) {
  const theme = THEMES[level % THEMES.length];
  let itemCount = 10;
  let diffCount = 3;
  if (level > 30) { itemCount = 18; diffCount = 5; }
  else if (level > 10) { itemCount = 14; diffCount = 4; }

  const base: Item[] = Array.from({ length: itemCount }).map((_, i) => {
    const idx = Math.floor(Math.random() * theme.pool.length);
    const altIdx = (idx + 1 + Math.floor(Math.random() * (theme.pool.length - 1))) % theme.pool.length;
    return {
      id: i,
      emoji: theme.pool[idx],
      altEmoji: theme.pool[altIdx],
      left: 10 + Math.floor(Math.random() * 75),
      top: 10 + Math.floor(Math.random() * 75),
    };
  });

  const diffIds = new Set<number>();
  while (diffIds.size < diffCount) diffIds.add(Math.floor(Math.random() * base.length));
  
  return { base, diffIds, themeName: theme.name };
}

function SpotDifference() {
  const { addStars, addCoins, addSticker } = useRewards();
  const [level, setLevel] = useState(0);
  const totalLevels = 50;
  const { base, diffIds, themeName } = useMemo(() => buildScene(level), [level]);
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
      celebrate(); addStars(3); addCoins(15); addSticker(1);
      setTimeout(() => { setFound(new Set()); setLevel(l => l + 1); setMissTap(0); }, 1500);
    }
  };

  const Scene = ({ side }: { side: "left" | "right" }) => (
    <div className="relative aspect-square w-full rounded-3xl bg-white/40 backdrop-blur border-2 border-white/30 shadow-pop overflow-hidden">
      <div className="absolute inset-0 bg-gradient-sky opacity-40" />
      {base.map(it => {
        const altered = side === "right" && diffIds.has(it.id);
        const emoji = altered ? it.altEmoji : it.emoji;
        return (
          <button
            key={it.id + side}
            onClick={() => side === "right" && tap(it.id)}
            className={`absolute text-3xl tap-bounce animate-float-soft ${found.has(it.id) && side === "right" ? "ring-4 ring-yellow-400 rounded-full bg-yellow/40 z-20" : ""}`}
            style={{ left: `${it.left}%`, top: `${it.top}%`, animationDelay: `${it.id * 0.15}s` }}
          >
            {emoji}
            {found.has(it.id) && side === "right" && <span className="absolute -top-2 -right-2 text-base animate-sparkle">✅</span>}
          </button>
        );
      })}
      <span className="absolute bottom-2 left-3 text-[10px] font-black uppercase tracking-widest text-slate-800/60">
        {side === "left" ? "Original" : "Find 🔍"}
      </span>
    </div>
  );

  return (
    <GameShell title="Spot Differences" gradient="bg-gradient-candy">
      <div className="flex-1 flex flex-col gap-4">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {level + 1} — {themeName}</span>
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

        <div className="grid grid-cols-1 gap-4">
          <Scene side="left" />
          <Scene side="right" />
        </div>
        
        <div className="flex justify-between items-center px-2">
          <p className="text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            Found: {found.size} / {diffIds.size}
          </p>
          {missTap > 0 && (
            <p className="text-[10px] font-black text-pink-200 uppercase tracking-widest animate-shake">
              Misses: {missTap}
            </p>
          )}
        </div>
      </div>
      <div className="mt-4">
        <Mascot mood="guide" message={`Look closely at the ${themeName}! 🔍`} />
      </div>
    </GameShell>
  );
}
