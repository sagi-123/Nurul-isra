import { useEffect, useState, useRef, useCallback } from "react";
import { type PrayerTimes } from "./use-prayer";
import { NotificationService } from "@/services/NotificationService";

const ADHAN_URL = "/Adhan.mp3";

export function useAdhan(timings: PrayerTimes | undefined) {
    const [isEnabled, setIsEnabled] = useState(() => {
        const saved = localStorage.getItem("adhan-enabled");
        return saved ? JSON.parse(saved) : false;
    });
    const [isUnlocked, setIsUnlocked] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const lastPlayedRef = useRef<string | null>(null);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio(ADHAN_URL);
        }
        localStorage.setItem("adhan-enabled", JSON.stringify(isEnabled));
    }, [isEnabled]);

    // Handle background notifications
    useEffect(() => {
        const setupNotifications = async () => {
            if (isEnabled && timings) {
                const hasPermission = await NotificationService.requestPermissions();
                if (hasPermission) {
                    await NotificationService.createChannel();
                    await NotificationService.cancelAll(); // Clear old ones
                    
                    const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
                    for (const prayer of prayers) {
                        const time = timings[prayer].replace(/\s*\(.*\)/, "");
                        await NotificationService.scheduleAdhan(prayer, time);
                    }
                }
            } else {
                await NotificationService.cancelAll();
            }
        };

        setupNotifications();
    }, [isEnabled, timings]);

    const playAdhan = useCallback(async () => {
        try {
            if (audioRef.current) {
                audioRef.current.currentTime = 0;
                await audioRef.current.play();
            }
        } catch (err) {
            console.error("Adhan playback failed. Audio might be locked by browser.", err);
        }
    }, []);

    useEffect(() => {
        if (!isEnabled || !timings) return;

        const checkAdhan = () => {
            const now = new Date();
            const nowMinutes = now.getHours() * 60 + now.getMinutes();

            const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;
            for (const prayer of prayers) {
                // E.g. "04:30" or "12:15"
                const prayerTime = timings[prayer].replace(/\s*\(.*\)/, "");
                const [h, m] = prayerTime.split(":").map(Number);
                const prayerMinutes = h * 60 + m;
                
                // Calculate exactly 10 minutes before
                let targetMinutes = prayerMinutes - 10;
                if (targetMinutes < 0) targetMinutes += 24 * 60;

                if (nowMinutes === targetMinutes && lastPlayedRef.current !== prayer) {
                    playAdhan();
                    lastPlayedRef.current = prayer;
                    break;
                }
            }
        };

        // For mobile aptitude: Increase interval to 15 seconds to save battery
        // while still ensuring we don't miss the exact target minute
        const interval = setInterval(checkAdhan, 15000);
        return () => clearInterval(interval);
    }, [isEnabled, timings, playAdhan]);

    const toggleAdhan = () => setIsEnabled(!isEnabled);

    const unlockAudio = () => {
        if (audioRef.current) {
            audioRef.current.play().then(() => {
                audioRef.current?.pause();
                setIsUnlocked(true);
            }).catch(err => console.error("Unlock failed", err));
        }
    };

    return { isEnabled, toggleAdhan, isUnlocked, unlockAudio };
}
