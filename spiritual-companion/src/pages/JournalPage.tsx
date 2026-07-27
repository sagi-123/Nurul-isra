import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface JournalEntry {
  id: string;
  date: string;
  text: string;
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem("gratitude-journal");
    return saved ? JSON.parse(saved) : [];
  });
  const [newEntry, setNewEntry] = useState("");
  const [isWriting, setIsWriting] = useState(false);

  useEffect(() => {
    localStorage.setItem("gratitude-journal", JSON.stringify(entries));
  }, [entries]);

  const handleSave = () => {
    if (!newEntry.trim()) return;
    
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      text: newEntry.trim()
    };
    
    setEntries([entry, ...entries]);
    setNewEntry("");
    setIsWriting(false);
    toast.success("Entry saved Alhamdulillah!");
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
    toast.success("Entry deleted");
  };

  return (
    <div className="px-4 pt-4 pb-24 min-h-screen bg-background flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-500/10 mb-3 text-rose-500">
          <Pencil size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Tafakkur</h1>
        <p className="text-sm text-muted-foreground mt-1 text-center max-w-[250px]">
          "If you are grateful, I will surely increase you..." (Quran 14:7)
        </p>
      </div>

      <AnimatePresence>
        {isWriting ? (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="mb-6"
          >
            <div className="islamic-card p-4 space-y-4 bg-card shadow-lg border-rose-500/20">
              <textarea
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="What are three things you are grateful for today?"
                className="w-full h-32 bg-background border border-border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/50 resize-none font-medium leading-relaxed"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setIsWriting(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-border text-foreground hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-rose-500 text-white shadow-md active:scale-95 transition-transform"
                >
                  Save Entry
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsWriting(true)}
            className="w-full flex items-center justify-center gap-2 py-4 mb-6 rounded-2xl border-2 border-dashed border-rose-500/30 text-rose-500 font-semibold hover:bg-rose-500/5 active:scale-[0.98] transition-all"
          >
            <Plus size={20} /> Write new entry
          </motion.button>
        )}
      </AnimatePresence>

      <div className="space-y-4 flex-1">
        {entries.length === 0 && !isWriting ? (
          <div className="text-center text-muted-foreground py-10 flex flex-col items-center">
            <Pencil size={40} className="mb-4 opacity-20" />
            <p>Your journal is empty.</p>
            <p className="text-sm mt-1">Start writing your daily blessings.</p>
          </div>
        ) : (
          <AnimatePresence>
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="islamic-card p-5 group"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-500/80">
                    {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                  </span>
                  <button 
                    onClick={() => handleDelete(entry.id)}
                    className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                  {entry.text}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
