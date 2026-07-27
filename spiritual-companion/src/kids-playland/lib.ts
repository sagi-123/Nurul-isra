import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

// --- FX ---
export function celebrate() {
  const colors = ["#ff5e9c", "#ffd23f", "#36c5f0", "#a06cd5", "#7ed957", "#ff9f1c"];
  confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 }, colors, scalar: 1.1 });
  setTimeout(() => {
    confetti({ particleCount: 50, spread: 100, origin: { y: 0.5, x: 0.3 }, colors });
    confetti({ particleCount: 50, spread: 100, origin: { y: 0.5, x: 0.7 }, colors });
  }, 200);
}

function tone(freq: number, duration = 0.15, type: OscillatorType = "sine", gain = 0.15) {
  if (typeof window === "undefined") return;
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext);
    if (!Ctx) return;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = gain;
    o.connect(g).connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    o.stop(ctx.currentTime + duration);
    setTimeout(() => ctx.close(), duration * 1000 + 50);
  } catch {}
}

export const sfx = {
  correct() {
    tone(660, 0.12, "triangle");
    setTimeout(() => tone(880, 0.18, "triangle"), 120);
    setTimeout(() => tone(1175, 0.22, "triangle"), 260);
  },
  wrong() {
    tone(220, 0.18, "sawtooth", 0.1);
    setTimeout(() => tone(180, 0.22, "sawtooth", 0.1), 160);
  },
  pop() { tone(520, 0.08, "sine", 0.12); },
  sparkle() { tone(1500, 0.08, "triangle", 0.08); setTimeout(() => tone(1900, 0.1, "triangle", 0.08), 80); },
};

// --- REWARDS ---
const KEY = "kids-arabic-rewards-v1";
type Rewards = { stars: number; coins: number; stickers: number };
const initial: Rewards = { stars: 0, coins: 0, stickers: 0 };

export function useRewards() {
  const [r, setR] = useState<Rewards>(initial);
  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) setR(JSON.parse(raw));
  }, []);

  const update = (patch: Partial<Rewards>) => {
    setR(prev => {
      const next = { ...prev };
      Object.entries(patch).forEach(([k, v]) => {
        (next as any)[k] += v;
      });
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  return { rewards: r, addStars: (n=1) => update({ stars: n }), addCoins: (n=5) => update({ coins: n }), addSticker: (n=1) => update({ stickers: n }) };
}
