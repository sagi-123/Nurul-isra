import { createFileRoute, Link } from "@tanstack/react-router";
import { FloatingBackground } from "@kids/components/FloatingBackground";
import { Mascot } from "@kids/components/Mascot";
import { useRewards } from "@kids/lib/rewards";
import { sfx } from "@kids/lib/fx";

export const Route = createFileRoute("/")({
  component: Hub,
  head: () => ({
    meta: [
      { title: "Yalla! Arabic Kids — Magical Learning Playground" },
      { name: "description", content: "Pick a game and start learning Arabic the fun way: letters, words, tracing, quizzes and Wudu master." },
    ],
  }),
});

type GameDef = {
  to: string;
  title: string;
  emoji: string;
  arabic: string;
  gradient: string;
  rotate: string;
};

const GAMES: GameDef[] = [
  { to: "/games/numbers",        title: "Arabic Numbers", emoji: "🔟", arabic: "الأرقام العربية", gradient: "bg-gradient-candy", rotate: "rotate-1" },
  { to: "/games/missing-letter", title: "Missing Letter", emoji: "🧠", arabic: "الحرف الناقص", gradient: "bg-gradient-primary", rotate: "-rotate-2" },
  { to: "/games/letter-match",  title: "Letter Puzzle", emoji: "🔤", arabic: "لغز الحروف", gradient: "bg-gradient-sun", rotate: "rotate-2" },
  { to: "/games/arrange-word",  title: "Arrange the Word", emoji: "🧩", arabic: "رتب الكلمة", gradient: "bg-gradient-grass", rotate: "-rotate-1" },
  { to: "/games/wudu",          title: "Wudu Master", emoji: "🧽", arabic: "أستاذ الوضوء", gradient: "bg-gradient-candy", rotate: "rotate-1" },
  { to: "/games/match-letters", title: "Match Letters", emoji: "🔡", arabic: "طابق الحروف", gradient: "bg-gradient-primary", rotate: "rotate-2" },
  { to: "/games/tracing",       title: "Letter Tracing", emoji: "✍️", arabic: "اكتب الحرف", gradient: "bg-gradient-sun", rotate: "-rotate-2" },
  { to: "/games/count",         title: "Count Objects", emoji: "🔢", arabic: "عد الأشياء", gradient: "bg-gradient-grass", rotate: "rotate-1" },
  { to: "/games/spot-difference", title: "Spot Differences", emoji: "🔍", arabic: "اكتشف الفرق", gradient: "bg-gradient-candy", rotate: "-rotate-1" },
  { to: "/games/quiz",          title: "Quiz Time", emoji: "❓", arabic: "وقت الأسئلة", gradient: "bg-gradient-primary", rotate: "rotate-2" },
  { to: "/games/sound-match",   title: "Sound Match", emoji: "🔊", arabic: "طابق الصوت", gradient: "bg-gradient-sun", rotate: "-rotate-1" },
  { to: "/games/shape-shifter", title: "Shape Shifter", emoji: "✨", arabic: "مبدل الأشكال", gradient: "bg-gradient-candy", rotate: "rotate-1" },
];

function Hub() {
  const { rewards } = useRewards();
  return (
    <main className="relative min-h-screen px-4 pt-5 pb-10">
      <FloatingBackground />

      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-purple">Yalla!</p>
          <h1 className="text-3xl font-extrabold leading-tight">
            Arabic Kids <span className="font-arabic text-primary">🎉</span>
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

      <section className="mt-5 rounded-3xl p-4 bg-card shadow-toy flex items-center gap-3">
        <Mascot mood="cheer" />
        <div className="flex-1">
          <p className="text-xs font-bold text-purple">Mascot Zaki says</p>
          <p className="text-sm font-extrabold text-foreground leading-snug">
            مرحبا! Pick a game and let's play! 🌟
          </p>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-extrabold uppercase tracking-widest text-purple mb-3 px-1">
          🎨 Creative Zone
        </h2>
        <Link
          to="/sticker-album"
          onClick={() => sfx.pop()}
          className="group relative block rounded-3xl p-5 bg-gradient-to-r from-indigo-500 to-purple-600 shadow-toy text-white tap-bounce overflow-hidden animate-pop-in"
        >
          <div className="absolute -top-4 -right-4 text-7xl opacity-20 group-hover:scale-110 transition">📖</div>
          <div className="flex items-center gap-4 relative">
            <div className="text-5xl animate-bounce-slow">📖</div>
            <div>
              <div className="font-black text-xl leading-tight">Sticker Album</div>
              <div className="font-arabic text-sm opacity-80">دفتر الملصقات السحري</div>
              <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-black bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                Decorate Now ✨
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-extrabold uppercase tracking-widest text-purple mb-3 px-1">
          🎪 Game World
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {GAMES.map((g, i) => (
            <Link
              key={g.to}
              to={g.to}
              onClick={() => sfx.pop()}
              className={`group relative rounded-3xl p-4 ${g.gradient} ${g.rotate} shadow-toy text-white tap-bounce overflow-hidden animate-pop-in`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute -top-4 -right-4 text-6xl opacity-20 group-hover:scale-110 transition">
                {g.emoji}
              </div>
              <div className="relative">
                <div className="text-4xl mb-2 animate-float-soft" style={{ animationDelay: `${i * 0.15}s` }}>
                  {g.emoji}
                </div>
                <div className="font-extrabold text-base leading-tight drop-shadow">{g.title}</div>
                <div className="font-arabic text-sm opacity-90 mt-0.5">{g.arabic}</div>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold bg-white/25 backdrop-blur px-2 py-1 rounded-full">
                  PLAY ▶
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-8 text-center text-xs font-bold text-muted-foreground">
        Made with 💖 for little learners
      </p>
    </main>
  );
}

function Stat({ icon, value, bg, small }: { icon: string; value: number; bg: string; small?: boolean }) {
  return (
    <div className={`${bg} text-white shadow-pop rounded-2xl ${small ? "px-2.5 h-8 text-xs" : "px-3 h-10 text-sm"} flex items-center gap-1 font-extrabold`}>
      <span>{icon}</span>
      <span>{value}</span>
    </div>
  );
}
