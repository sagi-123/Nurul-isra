import { useState, useEffect } from "react";
import { BookMarked, Save, BookOpen, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface QuranProgress {
  surah: number;
  ayah: number;
  juz: number;
  lastRead: string;
}

const TOTAL_SURAHS = 114;

export default function QuranTrackerPage() {
  const [progress, setProgress] = useState<QuranProgress>(() => {
    const saved = localStorage.getItem("quran-progress");
    return saved
      ? JSON.parse(saved)
      : { surah: 1, ayah: 1, juz: 1, lastRead: new Date().toISOString() };
  });

  const [surahInput, setSurahInput] = useState(progress.surah.toString());
  const [ayahInput, setAyahInput] = useState(progress.ayah.toString());
  const [juzInput, setJuzInput] = useState(progress.juz.toString());

  const handleSave = () => {
    const s = parseInt(surahInput) || 1;
    const a = parseInt(ayahInput) || 1;
    const j = parseInt(juzInput) || 1;

    const newProgress = {
      surah: Math.min(Math.max(s, 1), TOTAL_SURAHS),
      ayah: Math.max(a, 1),
      juz: Math.min(Math.max(j, 1), 30),
      lastRead: new Date().toISOString(),
    };

    setProgress(newProgress);
    setSurahInput(newProgress.surah.toString());
    setAyahInput(newProgress.ayah.toString());
    setJuzInput(newProgress.juz.toString());
    
    localStorage.setItem("quran-progress", JSON.stringify(newProgress));
    toast.success("Reading progress saved!");
  };

  const percentage = Math.round((progress.surah / TOTAL_SURAHS) * 100);

  return (
    <div className="px-4 pt-4 pb-20 space-y-6 animate-fade-in bg-background min-h-screen flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3 text-primary">
          <BookMarked size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Quran Tracker</h1>
        <p className="text-sm text-muted-foreground mt-1 text-center">
          "Read the Quran, for it will come as an intercessor for its reciters on the Day of Resurrection." (Muslim)
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="islamic-card p-6 border-t-4 border-t-primary"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <BookOpen size={16} className="text-primary" /> Current Progress
            </h2>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary">{percentage}%</span>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Completed</p>
          </div>
        </div>

        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-6">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full primary-gradient rounded-full"
          />
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Surah (1-114)</label>
              <input
                type="number"
                min="1"
                max="114"
                value={surahInput}
                onChange={(e) => setSurahInput(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Ayah</label>
              <input
                type="number"
                min="1"
                value={ayahInput}
                onChange={(e) => setAyahInput(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase">Juz (1-30)</label>
            <input
              type="number"
              min="1"
              max="30"
              value={juzInput}
              onChange={(e) => setJuzInput(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 mt-2 py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-md active:scale-95 transition-all"
          >
            <Save size={18} /> Update Progress
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-5 border border-border flex items-start gap-4"
      >
        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
          <CheckCircle size={20} className="text-emerald-500" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Last Read</h3>
          <p className="text-sm text-muted-foreground mt-1">
            You last read <span className="font-medium text-foreground">Surah {progress.surah}, Ayah {progress.ayah}</span> (Juz {progress.juz}).
          </p>
          <p className="text-[10px] text-muted-foreground mt-2">
            {new Date(progress.lastRead).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
