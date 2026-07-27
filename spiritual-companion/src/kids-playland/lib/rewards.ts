import { useEffect, useState } from "react";

const KEY = "kids-arabic-rewards-v1";
type PlacedSticker = { id: string; stickerId: string; x: number; y: number; scale: number; rotate: number };
type Rewards = { stars: number; coins: number; stickers: number; placedStickers: PlacedSticker[] };
const initial: Rewards = { stars: 0, coins: 0, stickers: 0, placedStickers: [] };

function read(): Rewards {
  if (typeof window === "undefined") return initial;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initial, ...JSON.parse(raw) } : initial;
  } catch { return initial; }
}

export function useRewards() {
  const [r, setR] = useState<Rewards>(initial);
  useEffect(() => { setR(read()); }, []);

  const update = (patch: Partial<Rewards>) => {
    setR(prev => {
      const next = { ...prev };
      Object.entries(patch).forEach(([k, v]) => {
        if (k === "placedStickers") {
          (next as any)[k] = v;
        } else {
          (next as any)[k] = (prev as any)[k] + (v as number);
        }
      });
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return { 
    rewards: r, 
    addStars: (n=1) => update({ stars: n }), 
    addCoins: (n=5) => update({ coins: n }), 
    addSticker: (n=1) => update({ stickers: n }),
    setPlacedStickers: (list: PlacedSticker[]) => update({ placedStickers: list })
  };
}
