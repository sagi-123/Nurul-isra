import { Home, Clock, Compass, BookOpen, Settings, LayoutGrid, Heart, Calendar, BookMarked, HelpCircle, MessageCircle, Calculator, Baby, Pencil, PenTool, Bell, BookOpenText, Image, MapPin, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const primaryTabs = [
  { id: "home", icon: Home, label: "Home" },
  { id: "prayer", icon: Clock, label: "Prayer" },
  { id: "tasbeeh", icon: LayoutGrid, label: "Tasbeeh" },
  { id: "duas", icon: BookOpen, label: "Duas" },
  { id: "more", icon: Settings, label: "More" },
];

const moreTabs = [
  { id: "qibla", icon: Compass, label: "Qibla" },
  { id: "calendar", icon: Calendar, label: "Calendar" },
  { id: "stories", icon: BookOpenText, label: "Stories" },
  { id: "reminders", icon: Bell, label: "Reminders" },
  { id: "names", icon: Heart, label: "99 Names" },
  { id: "hadith", label: "Daily Hadith", icon: MessageCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
  { id: "quran", label: "Quran Tracker", icon: BookMarked, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: "quiz", label: "Islamic Quiz", icon: HelpCircle, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { id: "zakat", label: "Zakat Calc", icon: Calculator, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: "journal", label: "Gratitude", icon: Pencil, color: "text-rose-500", bg: "bg-rose-500/10" },
  { id: "kids", label: "Kids Zone", icon: Baby, color: "text-orange-500", bg: "bg-orange-500/10" },
  { id: "diary", label: "AI Diary", icon: PenTool, color: "text-purple-500", bg: "bg-purple-500/10" },
  { id: "wallpaper", label: "Wallpapers", icon: Image, color: "text-violet-500", bg: "bg-violet-500/10" },
  { id: "hajj", label: "Hajj Guide", icon: MapPin, color: "text-emerald-600", bg: "bg-emerald-600/10" },
  { id: "ramadan", label: "Ramadan", icon: Moon, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { id: "settings", icon: Settings, label: "Settings" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const [showMore, setShowMore] = useState(false);
  const isMoreActive = moreTabs.some((t) => t.id === activeTab);

  return (
    <>
      {/* More menu overlay */}
      {showMore && (
        <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-20 right-2 left-2 max-w-lg mx-auto bg-card border border-border rounded-2xl shadow-xl p-2 grid grid-cols-4 gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            {moreTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setShowMore(false);
                  }}
                  className={`flex flex-col items-center gap-1 py-3 px-2 rounded-xl transition-colors ${
                    isActive ? "bg-primary/10" : "hover:bg-muted"
                  }`}
                >
                  <tab.icon
                    size={20}
                    className={isActive ? "text-primary" : "text-muted-foreground"}
                  />
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      )}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border">
        <div className="flex items-center justify-around px-2 py-1.5 max-w-lg mx-auto safe-area-bottom">
          {primaryTabs.map((tab) => {
            const isActive = tab.id === "more" ? isMoreActive : activeTab === tab.id;
            const isMore = tab.id === "more";

            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (isMore) {
                    setShowMore(!showMore);
                  } else {
                    onTabChange(tab.id);
                    setShowMore(false);
                  }
                }}
                className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-0 flex-1"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-primary/10 rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <tab.icon
                  size={20}
                  className={`relative z-10 transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`}
                />
                <span
                  className={`relative z-10 text-[10px] font-medium transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {isMore && isMoreActive
                    ? moreTabs.find((t) => t.id === activeTab)?.label || "More"
                    : tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
