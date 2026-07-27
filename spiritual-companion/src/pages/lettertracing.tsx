import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles, Check, Eraser } from "lucide-react";
import confetti from "canvas-confetti";

const LETTERS = [
  { char: "ا", sound: "alif" }, { char: "ب", sound: "baa" }, { char: "ت", sound: "taa" }, { char: "ث", sound: "thaa" },
  { char: "ج", sound: "jeem" }, { char: "ح", sound: "haa" }, { char: "خ", sound: "khaa" }, { char: "د", sound: "daal" },
  { char: "ذ", sound: "dhaal" }, { char: "ر", sound: "raa" }, { char: "ز", sound: "zay" }, { char: "س", sound: "seen" },
  { char: "ش", sound: "sheen" }, { char: "ص", sound: "saad" }, { char: "ض", sound: "daad" }, { char: "ط", sound: "taa_heavy" },
  { char: "ظ", sound: "zaa" }, { char: "ع", sound: "ayn" }, { char: "غ", sound: "ghayn" }, { char: "ف", sound: "faa" },
  { char: "ق", sound: "qaaf" }, { char: "ك", sound: "kaaf" }, { char: "ل", sound: "laam" }, { char: "م", sound: "meem" },
  { char: "ن", sound: "noon" }, { char: "هـ", sound: "haa_soft" }, { char: "و", sound: "waaw" }, { char: "ي", sound: "yaa" }
];

export default function LetterTracingGame({ onWin }: { onWin?: () => void }) {
  const [idx, setIdx] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [coverage, setCoverage] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskRef = useRef<HTMLCanvasElement | null>(null);
  const [mascotMood, setMascotMood] = useState<"thinking" | "happy" | "cheering">("thinking");

  const letter = LETTERS[idx];

  // Initialize Accuracy Mask
  useEffect(() => {
    const mask = maskRef.current;
    if (!mask) return;
    const ctx = mask.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    document.fonts.ready.then(() => {
      ctx.clearRect(0, 0, 400, 400);
      ctx.fillStyle = "black";
      ctx.font = "bold 280px 'Amiri', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(letter.char, 200, 200);
      resetBoard();
    });
  }, [idx]);

  const resetBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, 400, 400);
    
    // Draw faint guide letter
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = "#a855f7"; // purple-500
    ctx.font = "bold 280px 'Amiri', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(letter.char, 200, 200);
    ctx.globalAlpha = 1.0;

    setCompleted(false);
    setCoverage(0);
    setMascotMood("thinking");
  };

  const getPos = (e: React.PointerEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (e.clientX - rect.left) * (400 / rect.width),
      y: (e.clientY - rect.top) * (400 / rect.height)
    };
  };

  const checkAccuracy = (x: number, y: number) => {
    const ctx = maskRef.current?.getContext("2d");
    if (!ctx) return false;
    const pixel = ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    return pixel[3] > 0;
  };

  const updateCoverage = () => {
    const canvas = canvasRef.current;
    const mask = maskRef.current;
    if (!canvas || !mask) return;

    const uData = canvas.getContext("2d")!.getImageData(0, 0, 400, 400).data;
    const mData = mask.getContext("2d")!.getImageData(0, 0, 400, 400).data;

    let total = 0, covered = 0;
    for (let i = 3; i < mData.length; i += 4) {
      if (mData[i] > 0) {
        total++;
        if (uData[i] > 0) covered++;
      }
    }
    const score = (covered / total) * 100;
    setCoverage(score);

    if (score > 85 && !completed) {
      handleSuccess();
    }
  };

  const handleSuccess = () => {
    setCompleted(true);
    setMascotMood("cheering");
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

    if (idx === LETTERS.length - 1) {
      onWin?.();
    } else {
      setTimeout(() => setIdx(prev => prev + 1), 2000);
    }
  };

  const startDrawing = (e: React.PointerEvent) => {
    if (completed) return;
    setIsDrawing(true);
    setMascotMood("happy");
    const pos = getPos(e);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineWidth = 40;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#a855f7";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(168, 85, 247, 0.4)";
    }
  };

  const draw = (e: React.PointerEvent) => {
    if (!isDrawing || completed) return;
    const pos = getPos(e);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && checkAccuracy(pos.x, pos.y)) {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      if (Math.random() > 0.8) updateCoverage();
    } else if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl bg-gradient-to-br from-indigo-50 to-purple-50 rounded-[3rem] p-8 relative overflow-hidden shadow-2xl border-4 border-white">
      
      {/* Mascot */}
      <motion.div 
        className="absolute bottom-8 left-8 w-24 h-24 pointer-events-none z-30"
        animate={mascotMood === "cheering" ? { y: [0, -30, 0], scale: [1, 1.2, 1] } : { y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: mascotMood === "cheering" ? 0.4 : 2 }}
      >
        <img src="/mascot.png" alt="Mascot" className="w-full h-full object-contain" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-purple-600 px-4 py-1.5 rounded-2xl text-[10px] font-black whitespace-nowrap shadow-xl border-2 border-purple-100">
          {mascotMood === "thinking" ? "Trace the letter!" : mascotMood === "happy" ? "Great job!" : "MASHALLAH! ✨"}
        </div>
      </motion.div>

      <div className="absolute top-8 right-10 flex items-center gap-3">
        <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-purple-600 border border-purple-100 uppercase tracking-widest">
          {idx + 1} / {LETTERS.length}
        </div>
      </div>

      <h2 className="text-4xl font-black text-purple-700 mb-10 italic tracking-tighter drop-shadow-sm">Arabic Tracing</h2>

      <div className="relative bg-white rounded-[40px] shadow-2xl p-6 border-8 border-purple-100/50">
        <canvas ref={maskRef} width={400} height={400} className="hidden" />
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative z-10 touch-none cursor-crosshair"
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={() => { setIsDrawing(false); updateCoverage(); }}
        />
        
        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm z-20 rounded-[30px]"
            >
              <div className="bg-emerald-500/20 p-8 rounded-full border-4 border-emerald-500/50">
                <Check className="text-emerald-600" size={80} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 w-full px-12">
        <div className="flex justify-between items-center mb-4">
          <button onClick={resetBoard} className="flex items-center gap-2 px-6 py-3 bg-white text-purple-600 font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all border border-purple-100">
            <Eraser size={16} /> Reset
          </button>
          <div className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">
            {Math.round(coverage)}% Filled
          </div>
        </div>
        
        <div className="h-4 bg-white rounded-full overflow-hidden shadow-inner border-2 border-purple-100 p-0.5">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${coverage}%` }}
            className="h-full bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-500 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
