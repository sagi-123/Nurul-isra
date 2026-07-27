import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Quote, RefreshCw, Share2 } from "lucide-react";
import { dailyHadiths } from "@/data/hadith";
import { toast } from "sonner";

export default function HadithPage() {
  const [hadithIndex, setHadithIndex] = useState(0);

  // Pick a "daily" hadith based on the day of the year
  useEffect(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    setHadithIndex(dayOfYear % dailyHadiths.length);
  }, []);

  const currentHadith = dailyHadiths[hadithIndex];

  const handleNewHadith = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * dailyHadiths.length);
    } while (nextIndex === hadithIndex && dailyHadiths.length > 1);
    setHadithIndex(nextIndex);
  };

  const handleShare = async () => {
    const shareText = `"${currentHadith.text}"\n- Narrated by ${currentHadith.narrator} (${currentHadith.source})`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Daily Hadith',
          text: shareText,
        });
      } catch (err) {
        console.log("Share failed", err);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success("Hadith copied to clipboard!");
    }
  };

  return (
    <div className="px-4 pt-4 pb-20 space-y-6 animate-fade-in min-h-screen bg-background flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3 text-primary">
          <MessageCircle size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Daily Hadith</h1>
        <p className="text-sm text-muted-foreground mt-1">Wisdom from the Prophet (ﷺ)</p>
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <motion.div
          key={hadithIndex}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-card rounded-3xl p-6 shadow-xl border border-border relative overflow-hidden"
        >
          {/* Decorative background quote icon */}
          <Quote className="absolute top-4 right-4 w-24 h-24 text-primary/5 rotate-12" />
          
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full mb-6">
              {currentHadith.topic}
            </span>

            <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed mb-6">
              "{currentHadith.text}"
            </p>

            <div className="flex flex-col gap-1">
              <p className="text-sm font-bold text-foreground">Narrated by {currentHadith.narrator}</p>
              <p className="text-xs text-muted-foreground">{currentHadith.source}</p>
            </div>
          </div>
        </motion.div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handleNewHadith}
            className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full shadow-sm hover:bg-muted active:scale-95 transition-all"
          >
            <RefreshCw size={18} className="text-primary" />
            <span className="text-sm font-medium">Random</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full shadow-md active:scale-95 transition-all"
          >
            <Share2 size={18} />
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
