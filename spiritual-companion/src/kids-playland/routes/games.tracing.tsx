import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";
import { motion } from "framer-motion";

export const Route = createFileRoute("/games/tracing")({
  component: Tracing,
  head: () => ({ meta: [{ title: "Letter Tracing — Yalla! Arabic Kids" }] }),
});

const LETTERS = ["أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];

type Pt = { x: number; y: number };

function Tracing() {
  const { addStars, addCoins } = useRewards();
  const [idx, setIdx] = useState(0);
  const [strokes, setStrokes] = useState<Pt[][]>([]);
  const [drawing, setDrawing] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const letter = LETTERS[idx];

  const point = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    setDrawing(true);
    setStrokes(s => [...s, [point(e)]]);
    sfx.sparkle();
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing) return;
    setStrokes(s => {
      const last = s[s.length - 1];
      const p = point(e);
      const prev = last[last.length - 1];
      if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) < 3) return s;
      const next = [...s];
      next[next.length - 1] = [...last, p];
      return next;
    });
  };
  const end = () => setDrawing(false);

  const reset = () => { sfx.pop(); setStrokes([]); };
  const done = () => {
    if (strokes.flat().length < 20) { sfx.wrong(); return; }
    sfx.correct(); celebrate(); addStars(2); addCoins(8);
    setTimeout(() => { setStrokes([]); setIdx((idx + 1) % LETTERS.length); }, 1300);
  };

  const path = (pts: Pt[]) => pts.map((p, i) => (i === 0 ? `M${p.x} ${p.y}` : `L${p.x} ${p.y}`)).join(" ");

  return (
    <GameShell title="Letter Tracing" gradient="bg-gradient-sun">
      <div className="flex-1 flex flex-col items-center gap-4">
        {/* Progress Bar */}
        <div className="w-full px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Progress</span>
            <span>{idx + 1} / {LETTERS.length}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((idx + 1) / LETTERS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <p className="text-[11px] font-black uppercase tracking-widest text-slate-800/60 text-center">Trace the glowing letter!</p>

        <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-white shadow-pop overflow-hidden touch-none">
          {/* Guide letter */}
          <div className="absolute inset-0 grid place-items-center font-arabic font-black select-none pointer-events-none"
               style={{ fontSize: "16rem", color: "oklch(0.9 0.04 290)" }}>
            {letter}
          </div>
          {/* Dotted overlay */}
          <div className="absolute inset-0 grid place-items-center font-arabic font-black select-none pointer-events-none"
               style={{ fontSize: "16rem", WebkitTextStroke: "3px oklch(0.7 0.2 340)", color: "transparent" }}>
            {letter}
          </div>
          {/* Drawing surface */}
          <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
          >
            <defs>
              <linearGradient id="neon" x1="0" x2="1">
                <stop offset="0" stopColor="#ffd23f" />
                <stop offset="1" stopColor="#ff5e9c" />
              </linearGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="3" /></filter>
            </defs>
            {strokes.map((s, i) => (
              <g key={i}>
                <path d={path(s)} fill="none" stroke="url(#neon)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" opacity="0.6" />
                <path d={path(s)} fill="none" stroke="url(#neon)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </svg>
        </div>

        <div className="flex gap-3">
          <button onClick={reset} className="px-5 py-3 rounded-2xl bg-white text-foreground font-extrabold shadow-pop tap-bounce">
            🧽 Erase
          </button>
          <button onClick={done} className="px-5 py-3 rounded-2xl bg-gradient-primary text-white font-extrabold shadow-pop tap-bounce">
            ✓ Done
          </button>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood="guide" message={`Trace the letter ${letter} ✏️`} />
      </div>
    </GameShell>
  );
}
