import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, BookOpen, CheckCircle, Star, Flame } from "lucide-react";

interface DayLog {
  fasted: boolean;
  quranPages: number;
  taraweeh: boolean;
  charity: boolean;
}

const TOTAL_DAYS = 30;

export default function RamadanPlannerPage() {
  const [logs, setLogs] = useState<Record<number, DayLog>>(() => {
    const saved = localStorage.getItem("ramadan-planner");
    return saved ? JSON.parse(saved) : {};
  });
  const [selectedDay, setSelectedDay] = useState(1);

  useEffect(() => {
    localStorage.setItem("ramadan-planner", JSON.stringify(logs));
  }, [logs]);

  const currentLog: DayLog = logs[selectedDay] || { fasted: false, quranPages: 0, taraweeh: false, charity: false };

  const updateDay = (updates: Partial<DayLog>) => {
    setLogs(prev => ({
      ...prev,
      [selectedDay]: { ...currentLog, ...updates }
    }));
  };

  const totalFasted = Object.values(logs).filter(l => l.fasted).length;
  const totalQuranPages = Object.values(logs).reduce((sum, l) => sum + (l.quranPages || 0), 0);
  const totalTaraweeh = Object.values(logs).filter(l => l.taraweeh).length;
  const streak = calculateStreak(logs);

  return (
    <div className="px-4 pt-4 pb-24 min-h-screen bg-background flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/10 mb-3 text-indigo-500">
          <Moon size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Ramadan Planner</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your blessed month</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-2 mb-5">
        {[
          { label: "Fasted", value: totalFasted, icon: Star, color: "text-amber-500" },
          { label: "Quran", value: `${totalQuranPages}p`, icon: BookOpen, color: "text-emerald-500" },
          { label: "Taraweeh", value: totalTaraweeh, icon: Moon, color: "text-indigo-500" },
          { label: "Streak", value: `${streak}🔥`, icon: Flame, color: "text-red-500" },
        ].map((s, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border text-center">
            <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Day Selector Grid */}
      <div className="grid grid-cols-6 gap-2 mb-5">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map(day => {
          const dayLog = logs[day];
          const isDone = dayLog?.fasted;
          return (
            <button key={day} onClick={() => setSelectedDay(day)}
              className={`aspect-square rounded-xl text-sm font-bold flex items-center justify-center transition-all active:scale-90 border ${
                day === selectedDay
                  ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                  : isDone
                  ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                  : "bg-card text-foreground border-border"
              }`}>
              {isDone ? <CheckCircle size={16} /> : day}
            </button>
          );
        })}
      </div>

      {/* Day Detail */}
      <motion.div key={selectedDay} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="islamic-card p-5 space-y-4">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Moon size={18} className="text-primary" /> Day {selectedDay}
        </h2>

        <div className="space-y-3">
          <ToggleItem label="Fasted Today" checked={currentLog.fasted}
            onToggle={() => updateDay({ fasted: !currentLog.fasted })} emoji="🌙" />
          <ToggleItem label="Prayed Taraweeh" checked={currentLog.taraweeh}
            onToggle={() => updateDay({ taraweeh: !currentLog.taraweeh })} emoji="🕌" />
          <ToggleItem label="Gave Charity" checked={currentLog.charity}
            onToggle={() => updateDay({ charity: !currentLog.charity })} emoji="💝" />

          <div className="flex items-center justify-between p-3 rounded-2xl bg-muted/50">
            <span className="text-sm font-medium">📖 Quran Pages Read</span>
            <div className="flex items-center gap-2">
              <button onClick={() => updateDay({ quranPages: Math.max(0, currentLog.quranPages - 1) })}
                className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center font-bold text-foreground active:scale-90">-</button>
              <span className="w-8 text-center font-bold text-primary">{currentLog.quranPages}</span>
              <button onClick={() => updateDay({ quranPages: currentLog.quranPages + 1 })}
                className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold active:scale-90">+</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ToggleItem({ label, checked, onToggle, emoji }: { label: string; checked: boolean; onToggle: () => void; emoji: string }) {
  return (
    <button onClick={onToggle}
      className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all active:scale-[0.98] ${
        checked ? "bg-emerald-500/10 border border-emerald-500/30" : "bg-muted/50"
      }`}>
      <span className="text-sm font-medium">{emoji} {label}</span>
      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
        checked ? "bg-emerald-500 text-white" : "bg-card border border-border"
      }`}>
        {checked && <CheckCircle size={14} />}
      </div>
    </button>
  );
}

function calculateStreak(logs: Record<number, DayLog>): number {
  let streak = 0;
  for (let i = 30; i >= 1; i--) {
    if (logs[i]?.fasted) streak++;
    else if (streak > 0) break;
  }
  return streak;
}
