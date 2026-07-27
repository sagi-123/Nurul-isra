import { motion } from "framer-motion";
import { FloatingBackground, Mascot } from "./components";
import { useRewards, sfx } from "./lib";

type GameDef = {
  id: string;
  title: string;
  emoji: string;
  arabic: string;
  gradient: string;
  rotate: string;
};

const GAMES: GameDef[] = [
  { id: "numbers",        title: "Arabic Numbers", emoji: "🔟", arabic: "الأرقام العربية", gradient: "bg-gradient-candy", rotate: "rotate-1" },
  { id: "missing-letter", title: "Missing Letter", emoji: "🧠", arabic: "الحرف الناقص", gradient: "bg-gradient-primary", rotate: "-rotate-2" },
  { id: "letter-match",  title: "Letter Puzzle", emoji: "🔤", arabic: "لغز الحروف", gradient: "bg-gradient-sun", rotate: "rotate-2" },
  { id: "arrange-word",  title: "Arrange the Word", emoji: "🧩", arabic: "رتب الكلمة", gradient: "bg-gradient-grass", rotate: "-rotate-1" },
  { id: "wudu",          title: "Wudu Master", emoji: "🧽", arabic: "أستاذ الوضوء", gradient: "bg-gradient-candy", rotate: "rotate-1" },
  { id: "match-letters", title: "Match Letters", emoji: "🔡", arabic: "طابق الحروف", gradient: "bg-gradient-primary", rotate: "rotate-2" },
  { id: "tracing",       title: "Letter Tracing", emoji: "✍️", arabic: "اكتب الحرف", gradient: "bg-gradient-sun", rotate: "-rotate-2" },
  { id: "count",         title: "Count Objects", emoji: "🔢", arabic: "عد الأشياء", gradient: "bg-gradient-grass", rotate: "rotate-1" },
  { id: "spot-difference", title: "Spot Differences", emoji: "🔍", arabic: "اكتشف الفرق", gradient: "bg-gradient-candy", rotate: "-rotate-1" },
  { id: "quiz",          title: "Quiz Time", emoji: "❓", arabic: "وقت الأسئلة", gradient: "bg-gradient-primary", rotate: "rotate-2" },
];

export function PlaylandHub({ onSelect }: { onSelect: (id: string) => void }) {
  const { rewards } = useRewards();
  return (
    <div className="playland-theme min-h-screen relative overflow-x-hidden">
      <FloatingBackground />
      <main className="relative z-10 px-4 pt-5 pb-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-600">Yalla!</p>
            <h1 className="text-3xl font-black leading-tight text-slate-800">
              Arabic Kids <span className="text-primary-500">🎉</span>
            </h1>
          </div>
          <div className="flex flex-col gap-1.5 items-end">
            <Stat icon="⭐" value={rewards.stars} bg="bg-gradient-sun" />
            <div className="flex gap-1.5">
              <Stat icon="🪙" value={rewards.coins} bg="bg-gradient-primary" small />
              <Stat icon="🏅" value={rewards.stickers} bg="bg-gradient-grass" small />
            </div>
          </div>
        </header>

        <section className="mt-5 rounded-3xl p-5 bg-white shadow-toy flex items-center gap-4 border-4 border-white">
          <Mascot mood="cheer" />
          <div className="flex-1">
            <p className="text-[10px] font-black text-purple-500 uppercase tracking-widest">Mascot Zaki says</p>
            <p className="text-sm font-black text-slate-700 leading-snug">
              مرحبا! Pick a game and let's play! 🌟
            </p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-600 mb-4 px-1">
            🎪 Game World
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {GAMES.map((g, i) => (
              <motion.button
                key={g.id}
                onClick={() => { sfx.pop(); onSelect(g.id); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative rounded-[2.5rem] p-5 ${g.gradient} ${g.rotate} shadow-toy text-white text-left overflow-hidden border-4 border-white/20`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="absolute -top-4 -right-4 text-7xl opacity-20 group-hover:scale-110 transition-transform">
                  {g.emoji}
                </div>
                <div className="relative">
                  <div className="text-5xl mb-3 animate-float-soft" style={{ animationDelay: `${i * 0.15}s` }}>
                    {g.emoji}
                  </div>
                  <div className="font-black text-base leading-tight drop-shadow-md">{g.title}</div>
                  <div className="font-arabic text-sm opacity-90 mt-1">{g.arabic}</div>
                  <div className="mt-4 inline-flex items-center gap-1 text-[9px] font-black bg-white/30 backdrop-blur px-3 py-1 rounded-full uppercase tracking-widest">
                    PLAY ▶
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <p className="mt-12 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-50">
          Made with 💖 for little learners
        </p>
      </main>
    </div>
  );
}

function Stat({ icon, value, bg, small }: { icon: string; value: number; bg: string; small?: boolean }) {
  return (
    <div className={`${bg} text-white shadow-pop rounded-2xl ${small ? "px-3 h-8 text-xs" : "px-4 h-11 text-sm"} flex items-center gap-2 font-black border-2 border-white/20`}>
      <span className="drop-shadow-sm">{icon}</span>
      <span>{value}</span>
    </div>
  );
}
