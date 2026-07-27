import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/arrange-word")({
  component: ArrangeWord,
  head: () => ({ meta: [{ title: "Arrange the Word — Yalla! Arabic Kids" }] }),
});

const WORDS = [
  { word: "قمر", en: "Moon", emoji: "🌙" },
  { word: "شمس", en: "Sun", emoji: "☀️" },
  { word: "كتاب", en: "Book", emoji: "📖" },
  { word: "بيت", en: "House", emoji: "🏠" },
  { word: "تفاح", en: "Apple", emoji: "🍎" },
  { word: "أسد", en: "Lion", emoji: "🦁" },
  { word: "جمل", en: "Camel", emoji: "🐪" },
  { word: "حصان", en: "Horse", emoji: "🐎" },
  { word: "قطة", en: "Cat", emoji: "🐱" },
  { word: "كلب", en: "Dog", emoji: "🐶" },
  { word: "موز", en: "Banana", emoji: "🍌" },
  { word: "عنب", en: "Grapes", emoji: "🍇" },
  { word: "زهرة", en: "Flower", emoji: "🌸" },
  { word: "شجرة", en: "Tree", emoji: "🌳" },
  { word: "سيارة", en: "Car", emoji: "🚗" },
  { word: "طائرة", en: "Plane", emoji: "✈️" },
  { word: "سفينة", en: "Ship", emoji: "🚢" },
  { word: "مدرسة", en: "School", emoji: "🏫" },
  { word: "معلم", en: "Teacher", emoji: "👨‍🏫" },
  { word: "طالب", en: "Student", emoji: "🎒" },
  { word: "قلم", en: "Pen", emoji: "✏️" },
  { word: "ورقة", en: "Paper", emoji: "📄" },
  { word: "باب", en: "Door", emoji: "🚪" },
  { word: "نافذة", en: "Window", emoji: "🪟" },
  { word: "كرسي", en: "Chair", emoji: "🪑" },
  { word: "طاولة", en: "Table", emoji: "🪜" },
  { word: "سرير", en: "Bed", emoji: "🛏️" },
  { word: "خزانة", en: "Cupboard", emoji: "📦" },
  { word: "مطبخ", en: "Kitchen", emoji: "🍳" },
  { word: "حمام", en: "Bathroom", emoji: "🛁" },
  { word: "يد", en: "Hand", emoji: "✋" },
  { word: "رجل", en: "Leg", emoji: "🦵" },
  { word: "عين", en: "Eye", emoji: "👁️" },
  { word: "أذن", en: "Ear", emoji: "👂" },
  { word: "أنف", en: "Nose", emoji: "👃" },
  { word: "فم", en: "Mouth", emoji: "👄" },
  { word: "قلب", en: "Heart", emoji: "❤️" },
  { word: "أبيض", en: "White", emoji: "⬜" },
  { word: "أسود", en: "Black", emoji: "⬛" },
  { word: "أحمر", en: "Red", emoji: "🟥" },
  { word: "أزرق", en: "Blue", emoji: "🟦" },
  { word: "أخضر", en: "Green", emoji: "🟩" },
  { word: "أصفر", en: "Yellow", emoji: "🟨" },
  { word: "كبير", en: "Big", emoji: "🐘" },
  { word: "صغير", en: "Small", emoji: "🐜" },
  { word: "طويل", en: "Tall", emoji: "🦒" },
  { word: "قصير", en: "Short", emoji: "🐢" },
  { word: "سعيد", en: "Happy", emoji: "😊" },
  { word: "حزين", en: "Sad", emoji: "😢" },
  { word: "نجم", en: "Star", emoji: "⭐" },
];

function shuffle<T>(arr: T[]) { return [...arr].sort(() => Math.random() - 0.5); }

import { motion } from "framer-motion";

function ArrangeWord() {
  const { addStars, addCoins } = useRewards();
  const [round, setRound] = useState(0);
  const target = WORDS[round % WORDS.length];

  const [pool, setPool] = useState<{ id: number; ch: string }[]>([]);
  const [slot, setSlot] = useState<{ id: number; ch: string }[]>([]);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setPool(shuffle(target.word.split("").map((ch, id) => ({ id, ch }))));
    setSlot([]);
  }, [round, target.word]);

  const pickPool = (item: { id: number; ch: string }) => {
    sfx.pop();
    setPool(p => p.filter(x => x.id !== item.id));
    setSlot(s => [...s, item]);
  };
  const pickSlot = (item: { id: number; ch: string }) => {
    sfx.pop();
    setSlot(s => s.filter(x => x.id !== item.id));
    setPool(p => [...p, item]);
  };

  const built = useMemo(() => slot.map(s => s.ch).join(""), [slot]);
  const complete = slot.length === target.word.length;
  const correct = complete && built === target.word;

  useEffect(() => {
    if (!complete) return;
    if (correct) {
      sfx.correct(); celebrate(); addStars(2); addCoins(10);
      setTimeout(() => setRound(r => r + 1), 1500);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => {
        setShake(false);
        setPool(p => [...p, ...slot]);
        setSlot([]);
      }, 700);
    }
  }, [complete, correct]);

  const targetChars = target.word.split("");

  return (
    <GameShell title="Arrange the Word" gradient="bg-gradient-grass">
      <div className="flex-1 flex flex-col gap-5">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Level {round + 1}</span>
            <span>{round + 1} / {WORDS.length}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((round + 1) / WORDS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <div className="bg-white text-slate-800 rounded-3xl p-4 shadow-pop text-center animate-pop-in">
          <div className="text-6xl">{target.emoji}</div>
          <p className="text-sm font-black text-purple-600 mt-1 uppercase tracking-wide">{target.en}</p>
        </div>

        {/* Slots with Ghost Guide */}
        <div className={`min-h-[100px] rounded-[2rem] bg-white/20 border-4 border-dashed border-white/40 p-4 flex flex-row-reverse justify-center items-center gap-3 relative ${shake ? "animate-shake" : ""}`}>
          
          {/* Ghost Guide Background */}
          <div className="absolute inset-0 flex flex-row-reverse justify-center items-center gap-3 pointer-events-none opacity-20">
            {targetChars.map((ch, idx) => (
              <div key={idx} className="w-14 h-14 rounded-2xl border-2 border-white flex items-center justify-center font-arabic font-black text-4xl">
                {ch}
              </div>
            ))}
          </div>

          {/* Actual Dropped Letters */}
          {slot.map(s => (
            <motion.button
              layoutId={`char-${s.id}`}
              key={s.id}
              onClick={() => pickSlot(s)}
              className={`relative z-10 font-arabic font-black text-4xl w-14 h-14 rounded-2xl bg-yellow text-slate-800 shadow-pop tap-bounce ${correct ? "animate-glow" : ""}`}
            >
              {s.ch}
            </motion.button>
          ))}
        </div>

        {/* Pool */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-sm p-4 border border-white/10">
          <p className="text-[10px] font-black text-white uppercase mb-3 text-center tracking-widest opacity-80">Tap letters in order</p>
          <div className="flex flex-wrap justify-center gap-2">
            {pool.map(p => (
              <motion.button
                layoutId={`char-${p.id}`}
                key={p.id}
                onClick={() => pickPool(p)}
                className="font-arabic font-black text-4xl w-14 h-14 rounded-2xl bg-gradient-primary text-white shadow-pop tap-bounce border-2 border-white/20"
              >
                {p.ch}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood={correct ? "cheer" : "guide"} message={correct ? "Perfect order! 🌟" : "Look at the ghost letters! ✨"} />
      </div>
    </GameShell>
  );
}
