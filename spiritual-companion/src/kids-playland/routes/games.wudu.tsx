import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/wudu")({
  component: Wudu,
  head: () => ({ meta: [{ title: "Wudu Master — Yalla! Arabic Kids" }] }),
});

const STEPS = [
  { id: 1, emoji: "🤲", label: "Wash Hands", ar: "غسل اليدين" },
  { id: 2, emoji: "👄", label: "Rinse Mouth", ar: "المضمضة" },
  { id: 3, emoji: "👃", label: "Rinse Nose", ar: "الاستنشاق" },
  { id: 4, emoji: "😊", label: "Wash Face", ar: "غسل الوجه" },
  { id: 5, emoji: "💪", label: "Wash Arms", ar: "غسل الذراعين" },
  { id: 6, emoji: "🧠", label: "Wipe Head", ar: "مسح الرأس" },
  { id: 7, emoji: "👂", label: "Wipe Ears", ar: "مسح الأذنين" },
  { id: 8, emoji: "🦶", label: "Wash Feet", ar: "غسل القدمين" },
];

function shuffle<T>(arr: T[]) { return [...arr].sort(() => Math.random() - 0.5); }

function Wudu() {
  const { addStars, addCoins, addSticker } = useRewards();
  const [pool, setPool] = useState(shuffle(STEPS));
  const [order, setOrder] = useState<typeof STEPS>([]);
  const [splash, setSplash] = useState<number | null>(null);
  const [shake, setShake] = useState(false);

  const next = order.length + 1;

  const tap = (s: typeof STEPS[number]) => {
    if (s.id === next) {
      sfx.correct();
      setSplash(s.id);
      setTimeout(() => setSplash(null), 600);
      setOrder(o => [...o, s]);
      setPool(p => p.filter(x => x.id !== s.id));
      if (next === STEPS.length) {
        celebrate(); addStars(5); addCoins(25); addSticker(1);
        setTimeout(() => { setPool(shuffle(STEPS)); setOrder([]); }, 1800);
      }
    } else {
      sfx.wrong(); setShake(true); setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <GameShell title="Wudu Master" subtitle={`Step ${Math.min(next, STEPS.length)} of ${STEPS.length}`} gradient="bg-gradient-candy">
      <div className="flex-1 flex flex-col gap-4">
        <div className="rounded-3xl bg-white/95 text-foreground p-4 shadow-pop">
          <p className="text-xs font-extrabold text-purple uppercase mb-2 text-center">Wudu order</p>
          <div className="flex gap-1 flex-wrap justify-center">
            {STEPS.map(s => {
              const done = order.find(o => o.id === s.id);
              const isCurrent = next === s.id;
              return (
                <div
                  key={s.id}
                  className={`w-9 h-9 rounded-xl grid place-items-center text-lg font-extrabold transition
                    ${done ? "bg-green text-white shadow-pop" :
                      isCurrent ? "bg-yellow text-foreground animate-glow" :
                      "bg-muted text-muted-foreground"}`}
                >
                  {done ? "✓" : s.id}
                </div>
              );
            })}
          </div>
        </div>

        <div className={`grid grid-cols-2 gap-3 ${shake ? "animate-shake" : ""}`}>
          {pool.map(s => (
            <button
              key={s.id}
              onClick={() => tap(s)}
              className="relative rounded-3xl bg-white text-foreground shadow-pop py-4 tap-bounce overflow-hidden"
            >
              <div className="text-5xl">{s.emoji}</div>
              <div className="font-extrabold mt-1">{s.label}</div>
              <div className="font-arabic text-sm text-purple">{s.ar}</div>
              {splash === s.id && (
                <div className="absolute inset-0 grid place-items-center text-6xl animate-sparkle">💧</div>
              )}
            </button>
          ))}
          {pool.length === 0 && (
            <div className="col-span-2 text-center text-2xl font-extrabold py-8 animate-pop-in">
              🎉 You did it! Great job!
            </div>
          )}
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood={pool.length === 0 ? "cheer" : "guide"} message={pool.length === 0 ? "ما شاء الله!" : "What comes next?"} />
      </div>
    </GameShell>
  );
}
