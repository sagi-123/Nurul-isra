import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check, RotateCcw, Palette, Star, Volume2, Trophy } from "lucide-react";
import { coloringScenes, ColoringScene } from "@/data/ColoringData";
import confetti from "canvas-confetti";
import { toast } from "sonner";

const COLORS = [
  "#FF6B6B", "#4ECDC4", "#FFE66D", "#FF922B", 
  "#339AF0", "#51CF66", "#94D82D", "#FCC419",
  "#FF8787", "#DA77F2", "#BE4BDB", "#748FFC"
];

export default function ColoringPage({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const [selectedScene, setSelectedScene] = useState<ColoringScene | null>(null);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [activeColor, setActiveColor] = useState(COLORS[0]);
  const [isFinished, setIsFinished] = useState(false);

  const handleBack = () => {
    if (selectedScene) {
      setSelectedScene(null);
      setFills({});
      setIsFinished(false);
    } else {
      onNavigate?.("kids");
    }
  };

  const handleFill = (pathId: string) => {
    if (isFinished) return;
    setFills(prev => ({ ...prev, [pathId]: activeColor }));
  };

  const handleFinish = () => {
    setIsFinished(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    toast.success("MashaAllah! Beautiful coloring!");
    // In a real app, play dua audio here
  };

  if (!selectedScene) {
    return (
      <div className="min-h-screen bg-[#FFF9F5] p-4 pb-20">
        <header className="flex items-center gap-4 mb-8 pt-4">
          <button onClick={handleBack} className="p-2 bg-white rounded-2xl shadow-sm border border-orange-100">
            <ChevronLeft className="text-slate-600" />
          </button>
          <h1 className="text-2xl font-black text-slate-800">Color & Learn</h1>
        </header>

        <div className="grid grid-cols-2 gap-4">
          {coloringScenes.map((scene) => (
            <motion.button
              key={scene.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedScene(scene)}
              className="bg-white p-4 rounded-[2.5rem] shadow-lg border border-orange-50 text-left"
            >
              <div className="aspect-[4/3] bg-slate-50 rounded-2xl mb-4 flex items-center justify-center overflow-hidden border border-slate-100 p-2">
                <svg viewBox="0 0 500 300" className="w-full h-full opacity-30 grayscale">
                  {scene.paths.map(p => (
                    <path key={p.id} d={p.d} fill="none" stroke="#000" strokeWidth="2" />
                  ))}
                </svg>
              </div>
              <h3 className="font-black text-slate-800 text-sm mb-1">{scene.title}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase">{scene.arabicTitle}</p>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col p-4 pb-24">
      <header className="flex items-center justify-between mb-6 pt-4">
        <button onClick={handleBack} className="p-2 bg-white/10 rounded-2xl text-white">
          <ChevronLeft />
        </button>
        <div className="text-center">
          <h1 className="text-white font-black text-lg">{selectedScene.title}</h1>
          <p className="text-rose-400 text-[10px] font-black uppercase tracking-widest">{selectedScene.arabicTitle}</p>
        </div>
        <button 
          onClick={() => setFills({})}
          className="p-2 bg-white/10 rounded-2xl text-white"
        >
          <RotateCcw size={20} />
        </button>
      </header>

      <div className="flex-1 bg-white rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center p-4">
        <svg 
          viewBox="0 0 500 500" 
          className="w-full h-full max-h-[60vh] transition-all duration-500"
          style={{ transform: isFinished ? 'scale(1.1)' : 'scale(1)' }}
        >
          {selectedScene.paths.map((path) => (
            <motion.path
              key={path.id}
              d={path.d}
              fill={fills[path.id] || "#f8fafc"}
              stroke="#cbd5e1"
              strokeWidth="2"
              onClick={() => handleFill(path.id)}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer transition-colors duration-300"
              style={{ strokeLinejoin: "round" }}
            />
          ))}
        </svg>

        <AnimatePresence>
          {isFinished && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 bg-rose-500/10 flex flex-col items-center justify-center text-center p-10 pointer-events-none"
            >
              <div className="w-20 h-20 bg-amber-400 rounded-3xl flex items-center justify-center shadow-2xl mb-4">
                <Star size={40} className="text-white" fill="currentColor" />
              </div>
              <h2 className="text-slate-800 text-2xl font-black mb-2">MashaAllah!</h2>
              <div className="bg-white/80 backdrop-blur p-4 rounded-2xl border border-white max-w-xs">
                <p className="text-rose-500 font-arabic text-xl mb-2">{selectedScene.dua}</p>
                <div className="flex items-center gap-2 justify-center text-slate-500 font-bold text-[10px]">
                  <Volume2 size={12} /> Playing Du'aa...
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isFinished && (
        <div className="mt-6 space-y-4">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide no-scrollbar">
            {COLORS.map(color => (
              <button
                key={color}
                onClick={() => setActiveColor(color)}
                className={`
                  flex-shrink-0 w-10 h-10 rounded-full border-4 transition-all
                  ${activeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60'}
                `}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          <button
            onClick={handleFinish}
            className="w-full py-4 bg-emerald-500 text-white rounded-[2rem] font-black text-lg shadow-[0_8px_0_rgb(5,150,105)] active:translate-y-2 active:shadow-none transition-all"
          >
            I'M FINISHED!
          </button>
        </div>
      )}
    </div>
  );
}
