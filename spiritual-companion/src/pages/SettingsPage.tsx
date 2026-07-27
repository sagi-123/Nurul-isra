import { motion } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";
import { useTasbeeh } from "@/hooks/use-tasbeeh";
import { Moon, Sun, RotateCcw, MapPin, Bell, LogOut, Star, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLocation, usePrayerTimes } from "@/hooks/use-prayer";
import { useAdhan } from "@/hooks/use-adhan";
import { useAuth } from "@/hooks/use-auth";

export default function SettingsPage({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const { isDark, toggle } = useTheme();
  const { reset } = useTasbeeh();
  const { location, loading, error, refreshLocation } = useLocation();
  const { prayerData } = usePrayerTimes(location);
  const { isEnabled: adhanEnabled, toggleAdhan, isUnlocked, unlockAudio } = useAdhan(prayerData?.timings);
  const { signOut, user } = useAuth();
  const fullName = user?.user_metadata?.full_name || "Guest User";

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("prayer-notifications");
    return saved ? JSON.parse(saved) : { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true };
  });

  const toggleNotification = (prayer: string) => {
    const updated = { ...notifications, [prayer]: !notifications[prayer] };
    setNotifications(updated);
    localStorage.setItem("prayer-notifications", JSON.stringify(updated));
  };

  return (
    <div className="px-4 pt-4 pb-2 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-arabic text-xl text-foreground">Settings</h1>
      </div>

      {/* User Profile Summary */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="islamic-card p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-lg shrink-0">
          <img src="/logo.png" alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h2 className="font-bold text-lg text-foreground">{fullName}</h2>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
      </motion.div>


      {/* Theme */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="islamic-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? <Moon size={20} className="text-accent" /> : <Sun size={20} className="text-accent" />}
            <div>
              <p className="text-sm font-medium text-foreground">Theme</p>
              <p className="text-xs text-muted-foreground">{isDark ? "Dark Mode" : "Light Mode"}</p>
            </div>
          </div>
          <button
            onClick={toggle}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors ${isDark ? "bg-primary" : "bg-border"
              }`}
          >
            <motion.div
              className="w-6 h-6 rounded-full bg-card shadow-sm"
              animate={{ x: isDark ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          </button>
        </div>
      </motion.div>

      {/* Prayer Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="islamic-card p-4"
      >
        <div className="flex items-center gap-2 mb-4">
          <Bell size={18} className="text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Prayer Notifications</h3>
        </div>
        <div className="space-y-3">
          {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((prayer) => (
            <div key={prayer} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{prayer}</span>
              <button
                onClick={() => toggleNotification(prayer)}
                className={`w-10 h-6 rounded-full p-0.5 transition-colors ${notifications[prayer] ? "primary-gradient shadow-sm" : "bg-border"
                  }`}
              >
                <motion.div
                  className="w-5 h-5 rounded-full bg-card shadow-sm"
                  animate={{ x: notifications[prayer] ? 16 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Adhan Settings */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="islamic-card p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">Adhan Audio</p>
              <p className="text-xs text-muted-foreground">Play call to prayer</p>
            </div>
          </div>
          <button
            onClick={toggleAdhan}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors ${adhanEnabled ? "bg-primary" : "bg-border"}`}
          >
            <motion.div
              className="w-6 h-6 rounded-full bg-card shadow-sm"
              animate={{ x: adhanEnabled ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          </button>
        </div>
        {!isUnlocked && adhanEnabled && (
          <button
            onClick={unlockAudio}
            className="w-full mt-2 py-2 px-4 rounded-xl accent-gradient text-white text-xs font-semibold shadow-sm active:scale-95 transition-transform"
          >
            Unlock Audio for Browser
          </button>
        )}
      </motion.div>

      {/* Location */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="islamic-card p-4 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">Location</p>
              <p className="text-xs text-muted-foreground">
                {loading ? "Detecting location..." : (location?.city ? `${location.city}, ${location.country}` : "Using device GPS for prayer times")}
              </p>
              {location?.latitude && (
                <p className="text-[9px] text-muted-foreground/60 mt-0.5">
                  Lat: {location.latitude.toFixed(4)}, Lng: {location.longitude.toFixed(4)}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={refreshLocation}
            disabled={loading}
            className={`p-2 rounded-full hover:bg-muted transition-colors ${loading ? "animate-spin opacity-50" : ""}`}
            title="Refresh Location"
          >
            <RotateCcw size={16} className="text-accent" />
          </button>
        </div>

        {error && <p className="text-[10px] text-destructive mt-2">{error}</p>}
      </motion.div>

      {/* Reset Tasbeeh */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={reset}
          className="w-full islamic-card p-4 flex items-center gap-3 text-left"
        >
          <RotateCcw size={20} className="text-destructive" />
          <div>
            <p className="text-sm font-medium text-foreground">Reset Tasbeeh</p>
            <p className="text-xs text-muted-foreground">Reset your Dhikr counter to zero</p>
          </div>
        </button>
      </motion.div>

      {/* Sign Out */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <button
          onClick={signOut}
          className="w-full islamic-card p-4 flex items-center gap-3 text-left"
        >
          <LogOut size={20} className="text-destructive" />
          <div>
            <p className="text-sm font-medium text-foreground">Sign Out</p>
            <p className="text-xs text-muted-foreground">Log out of your account</p>
          </div>
        </button>
      </motion.div>

      <p className="text-center text-xs text-muted-foreground pt-4">
        ﷽ · Nurul Isra v1.0.1
      </p>
    </div>
  );
}
