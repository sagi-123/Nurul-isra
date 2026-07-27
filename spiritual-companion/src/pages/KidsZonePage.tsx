import { motion } from "framer-motion";
import { Baby, Star, Volume2, Gamepad2, Trophy, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";

const arabicLetters = [
  { id: 1, char: "ا", name: "Alif" }, { id: 2, char: "ب", name: "Baa" }, { id: 3, char: "ت", name: "Taa" }, { id: 4, char: "ث", name: "Thaa" },
  { id: 5, char: "ج", name: "Jeem" }, { id: 6, char: "ح", name: "Haa" }, { id: 7, char: "خ", name: "Khaa" }, { id: 8, char: "د", name: "Daal" },
  { id: 9, char: "ذ", name: "Dhaal" }, { id: 10, char: "ر", name: "Raa" }, { id: 11, char: "ز", name: "Zay" }, { id: 12, char: "س", name: "Seen" },
  { id: 13, char: "ش", name: "Sheen" }, { id: 14, char: "ص", name: "Saad" }, { id: 15, char: "ض", name: "Daad" }, { id: 16, char: "ط", name: "Taa" },
  { id: 17, char: "ظ", name: "Zaa" }, { id: 18, char: "ع", name: "Ayn" }, { id: 19, char: "غ", name: "Ghayn" }, { id: 20, char: "ف", name: "Faa" },
  { id: 21, char: "ق", name: "Qaaf" }, { id: 22, char: "ك", name: "Kaaf" }, { id: 23, char: "ل", name: "Laam" }, { id: 24, char: "م", name: "Meem" },
  { id: 25, char: "ن", name: "Noon" }, { id: 26, char: "هـ", name: "Haa" }, { id: 27, char: "و", name: "Waw" }, { id: 28, char: "ي", name: "Yaa" }
];

export default function KidsZonePage({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playLetter = (id: number) => {
    setIsPlaying(true);
    
    // Play the local MP3 file
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    
    audioRef.current.src = `/k${id}.mp3`;
    audioRef.current.play().catch(() => {
      // Fallback if local file blocked: Speech Synthesis
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const ut = new SpeechSynthesisUtterance(arabicLetters[id-1].char);
        ut.lang = 'ar-SA';
        window.speechSynthesis.speak(ut);
      }
    });

    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
    });

    setTimeout(() => setIsPlaying(false), 1000);
  };

  return (
    <div className="px-4 pt-4 pb-24 min-h-screen bg-[#FFF9F5] flex flex-col items-center">
      <div className="flex flex-col items-center pt-16 pb-12 text-center w-full max-w-md">
        <motion.div 
          animate={isPlaying ? { 
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0]
          } : {}}
          className="w-28 h-28 bg-rose-500 rounded-[3rem] flex items-center justify-center shadow-2xl mb-8 relative border-4 border-white"
        >
          <Baby size={56} className="text-white" />
          <motion.div
            animate={{ opacity: isPlaying ? 1 : 0, y: isPlaying ? -40 : 0 }}
            className="absolute -top-4 -right-4 bg-amber-400 p-2 rounded-full text-white shadow-lg"
          >
            <Star size={20} fill="currentColor" />
          </motion.div>
        </motion.div>

        <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">Kids Alif Baa!</h1>
        <p className="text-slate-500 font-bold text-lg mb-8">Tap a letter to play!</p>
      </div>

      <div dir="rtl" className="grid grid-cols-4 gap-4 w-full max-w-sm px-2 mb-20">
        {arabicLetters.map((letter, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => playLetter(letter.id)}
            className={`
              relative aspect-square flex flex-col items-center justify-center rounded-[2rem] shadow-lg border-b-8 transition-all active:translate-y-2 active:border-b-0
              ${[
                "bg-rose-100 text-rose-600 border-rose-300",
                "bg-amber-100 text-amber-600 border-amber-300",
                "bg-emerald-100 text-emerald-600 border-emerald-300",
                "bg-sky-100 text-sky-600 border-sky-300",
                "bg-indigo-100 text-indigo-600 border-indigo-300"
              ][idx % 5]}
            `}
          >
            <span className="text-4xl font-arabic font-black">{letter.char}</span>
            <span className="text-[10px] font-black opacity-30 uppercase mt-1 tracking-tighter">{letter.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Gaming Zone Entry Card */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onNavigate?.("games")}
        className="w-full max-w-sm bg-slate-900 p-6 rounded-[2.5rem] shadow-2xl text-left relative overflow-hidden border-4 border-white mb-10"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Gamepad2 className="text-rose-500" size={24} />
            <h2 className="text-2xl font-black text-white">Gaming Zone</h2>
          </div>
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-4">Challenge your brain!</p>
          <div className="flex items-center gap-2 bg-rose-500/20 px-3 py-1 rounded-full w-fit border border-rose-500/30">
            <Sparkles size={12} className="text-rose-400" />
            <span className="text-rose-400 text-[10px] font-black uppercase tracking-wider">Play Memory Match</span>
          </div>
        </div>
        <motion.div 
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute -right-8 -bottom-8 text-white/10"
        >
          <Trophy size={160} />
        </motion.div>
      </motion.button>

      {/* Activity Center */}
      <div className="w-full max-w-sm mb-10">
        <h2 className="text-xl font-black text-slate-800 mb-4 px-2">Activity Center 🏫</h2>
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate?.("activity-sound")}
            className="bg-sky-500 p-4 rounded-[2rem] shadow-lg text-left relative overflow-hidden h-40"
          >
            <div className="relative z-10">
              <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
                <Volume2 className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-black text-white leading-tight">Sound Check</h3>
              <p className="text-white/70 text-[10px] font-bold uppercase mt-1">Listen & Learn</p>
            </div>
            <Volume2 className="absolute -right-4 -bottom-4 text-white/10" size={100} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate?.("activity-missing")}
            className="bg-amber-500 p-4 rounded-[2rem] shadow-lg text-left relative overflow-hidden h-40"
          >
            <div className="relative z-10">
              <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
                <Star className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-black text-white leading-tight">Missing Letter</h3>
              <p className="text-white/70 text-[10px] font-bold uppercase mt-1">Word Puzzle</p>
            </div>
            <Sparkles className="absolute -right-4 -bottom-4 text-white/10" size={100} />
          </motion.button>
        </div>
      </div>

      <div className="w-full max-w-sm p-6 bg-white rounded-[2.5rem] shadow-xl border border-rose-50 flex items-center gap-4">
        <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center">
          <Volume2 size={24} />
        </div>
        <p className="text-xs text-slate-500 font-bold leading-tight italic">
          If you don't hear sound, please check your computer's speaker volume! 🔊
        </p>
      </div>
    </div>
  );
}
