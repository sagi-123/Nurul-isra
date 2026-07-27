import { motion } from "framer-motion";
import { useRewards } from "./lib";

export function Mascot({ mood = "happy", message }: { mood?: "happy" | "cheer" | "guide" | "sad"; message?: string }) {
  const face = mood === "cheer" ? "🤩" : mood === "guide" ? "😊" : mood === "sad" ? "😟" : "😄";

  return (
    <div className="flex items-end gap-3">
      <div className="relative animate-float-soft">
        <div className="relative w-20 h-20 rounded-full bg-gradient-primary shadow-toy grid place-items-center text-4xl border-4 border-white/20">
          <span className="drop-shadow">{face}</span>
          <div className="absolute -top-3 -left-2 w-7 h-7 rounded-full bg-[oklch(0.78_0.2_340)] rotate-12 shadow-pop border-2 border-white/10" />
          <div className="absolute -top-3 -right-2 w-7 h-7 rounded-full bg-[oklch(0.78_0.2_340)] -rotate-12 shadow-pop border-2 border-white/10" />
          <div className="absolute bottom-3 left-2 w-3 h-2 rounded-full bg-[oklch(0.85_0.18_25_/_0.7)]" />
          <div className="absolute bottom-3 right-2 w-3 h-2 rounded-full bg-[oklch(0.85_0.18_25_/_0.7)]" />
        </div>
        {mood === "cheer" && (
          <span className="absolute -top-3 -right-3 text-xl animate-sparkle">✨</span>
        )}
      </div>
      {message && (
        <div className="relative max-w-[60%] rounded-3xl rounded-bl-sm bg-white text-slate-800 px-4 py-2 shadow-pop text-sm font-black border-2 border-slate-100">
          {message}
        </div>
      )}
    </div>
  );
}

export function FloatingBackground() {
  const items = [
    { emoji: "☁️", top: "8%", left: "5%", size: "text-5xl", delay: "0s", r: "-6deg" },
    { emoji: "☁️", top: "20%", right: "8%", size: "text-4xl", delay: "1s", r: "4deg" },
    { emoji: "🎈", top: "35%", left: "8%", size: "text-4xl", delay: "0.4s", r: "-8deg" },
    { emoji: "⭐", top: "12%", right: "20%", size: "text-3xl", delay: "0.8s", r: "10deg" },
    { emoji: "🌟", top: "60%", left: "4%", size: "text-3xl", delay: "1.2s", r: "0deg" },
    { emoji: "🎈", top: "70%", right: "6%", size: "text-5xl", delay: "0.2s", r: "6deg" },
    { emoji: "✨", top: "45%", right: "14%", size: "text-2xl", delay: "0.6s", r: "0deg" },
    { emoji: "🪁", top: "85%", left: "20%", size: "text-4xl", delay: "1.4s", r: "-12deg" },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10 bg-gradient-sky">
      {items.map((it, i) => (
        <div key={i} className={`absolute ${it.size} animate-float opacity-90`} style={{ top: it.top, left: it.left, right: it.right, animationDelay: it.delay, ["--r" as any]: it.r }}>
          {it.emoji}
        </div>
      ))}
    </div>
  );
}

export function GameShell({ 
  title, 
  subtitle, 
  gradient = "bg-gradient-primary", 
  children, 
  onBack 
}: { 
  title: string; 
  subtitle?: string; 
  gradient?: string; 
  children: React.ReactNode;
  onBack: () => void;
}) {
  const { rewards } = useRewards();
  return (
    <div className="min-h-screen flex flex-col px-4 pt-4 pb-8 playland-theme relative z-10">
      <header className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="tap-bounce w-11 h-11 rounded-2xl bg-white shadow-pop grid place-items-center text-2xl border-2 border-slate-100"
        >
          🏠
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-black text-slate-800 leading-tight">{title}</h1>
          {subtitle && <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 px-3 h-11 rounded-2xl bg-white shadow-pop font-black text-sm text-slate-700 border-2 border-slate-100">
          <span className="text-amber-400">⭐</span>
          <span>{rewards.stars}</span>
        </div>
      </header>

      <div className={`mt-4 rounded-[2.5rem] p-6 shadow-toy ${gradient} text-white flex-1 flex flex-col border-4 border-white/20`}>
        {children}
      </div>
    </div>
  );
}
