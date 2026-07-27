import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRewards } from "@kids/lib/rewards";
import { ALL_STICKERS, Sticker } from "@kids/lib/stickers";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { sfx } from "@kids/lib/fx";

export const Route = createFileRoute("/sticker-album")({
  component: StickerAlbum,
  head: () => ({ meta: [{ title: "My Magical Sticker Album — Yalla! Arabic Kids" }] }),
});

function StickerAlbum() {
  const { rewards, setPlacedStickers } = useRewards();
  const [selected, setSelected] = useState<Sticker | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Unlocked stickers are based on the 'stickers' count reward
  const unlockedCount = Math.min(rewards.stickers, ALL_STICKERS.length);
  const unlocked = ALL_STICKERS.slice(0, Math.max(1, unlockedCount)); // Always give at least 1 to start

  const placeSticker = (e: React.MouseEvent | React.TouchEvent) => {
    if (!selected || !canvasRef.current) return;
    
    sfx.pop();
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    const newSticker = {
      id: Math.random().toString(36).substr(2, 9),
      stickerId: selected.id,
      x,
      y,
      scale: 0.8 + Math.random() * 0.4,
      rotate: Math.random() * 40 - 20,
    };

    setPlacedStickers([...rewards.placedStickers, newSticker]);
    // Optionally deselect after placing
    // setSelected(null);
  };

  const removeSticker = (id: string) => {
    sfx.pop();
    setPlacedStickers(rewards.placedStickers.filter(s => s.id !== id));
  };

  return (
    <GameShell title="Sticker Album" gradient="bg-gradient-grass">
      <div className="flex-1 flex flex-col gap-4">
        
        {/* The Magical Canvas */}
        <div 
          ref={canvasRef}
          onClick={placeSticker}
          className="relative flex-1 min-h-[300px] rounded-[2.5rem] bg-gradient-to-b from-sky-300 to-green-200 border-4 border-white shadow-pop overflow-hidden cursor-crosshair"
        >
          {/* Background Decorations */}
          <div className="absolute bottom-0 w-full h-1/3 bg-green-400/30" />
          <div className="absolute top-10 left-10 text-6xl opacity-20">☁️</div>
          <div className="absolute top-20 right-20 text-5xl opacity-10">☁️</div>
          
          <AnimatePresence>
            {rewards.placedStickers.map(s => {
              const def = ALL_STICKERS.find(as => as.id === s.stickerId);
              return (
                <motion.div
                  key={s.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: s.scale, opacity: 1, x: "-50%", y: "-50%" }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute cursor-pointer"
                  style={{ left: `${s.x}%`, top: `${s.y}%`, rotate: `${s.rotate}deg` }}
                  onClick={(e) => { e.stopPropagation(); removeSticker(s.id); }}
                >
                  <div className="text-5xl drop-shadow-lg select-none hover:brightness-110 transition">
                    {def?.emoji}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {!selected && rewards.placedStickers.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center p-10 text-center">
              <p className="text-white font-black text-xl drop-shadow-md">
                Pick a sticker below and tap here to decorate! ✨
              </p>
            </div>
          )}
        </div>

        {/* Sticker Tray */}
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-4 border border-white/20 shadow-pop">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] font-black text-white uppercase tracking-widest">My Collection ({unlockedCount}/{ALL_STICKERS.length})</h3>
            <button 
              onClick={() => { sfx.pop(); setPlacedStickers([]); }}
              className="text-[10px] font-black text-white/60 hover:text-white uppercase tracking-widest underline"
            >
              Clear All
            </button>
          </div>
          
          <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar">
            {unlocked.map(s => (
              <button
                key={s.id}
                onClick={() => { sfx.pop(); setSelected(s); }}
                className={`flex-shrink-0 w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition shadow-pop
                  ${selected?.id === s.id ? "bg-yellow scale-110 ring-4 ring-white" : "bg-white/40 hover:bg-white/60"}`}
              >
                <div className="text-3xl">{s.emoji}</div>
              </button>
            ))}
            {unlockedCount < ALL_STICKERS.length && (
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-black/10 border-2 border-dashed border-white/20 flex items-center justify-center text-white/30 text-2xl">
                🔒
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood="guide" message={selected ? `Tap the grass to place your ${selected.name}!` : "Pick a sticker to start decorating!"} />
      </div>
    </GameShell>
  );
}
