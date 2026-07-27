import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GameShell } from "@kids/components/GameShell";
import { Mascot } from "@kids/components/Mascot";
import { celebrate, sfx } from "@kids/lib/fx";
import { useRewards } from "@kids/lib/rewards";

export const Route = createFileRoute("/games/quiz")({
  component: Quiz,
  head: () => ({ meta: [{ title: "Quiz Time — Yalla! Arabic Kids" }] }),
});

type Q = { q: string; options: { label: string; emoji?: string; correct?: boolean }[] };
const QS: Q[] = [
  { q: "Which animal says مَواء (meow)?", options: [{ label: "🐱 Cat", correct: true }, { label: "🐶 Dog" }, { label: "🐮 Cow" }, { label: "🐑 Sheep" }] },
  { q: "Which one means شمس (Sun)?", options: [{ label: "🌙 Moon" }, { label: "☀️ Sun", correct: true }, { label: "⭐ Star" }, { label: "☁️ Cloud" }] },
  { q: "How do you say 'water' in Arabic?", options: [{ label: "ماء (Maa')", correct: true }, { label: "خبز (Khubz)" }, { label: "نار (Naar)" }, { label: "ورد (Ward)" }] },
  { q: "Pick the letter ب (Ba)", options: [{ label: "أ" }, { label: "ت" }, { label: "ب", correct: true }, { label: "ث" }] },
  { q: "Which fruit is a موز (Banana)?", options: [{ label: "🍎 Apple" }, { label: "🍌 Banana", correct: true }, { label: "🍇 Grapes" }, { label: "🍊 Orange" }] },
  { q: "Which animal is an أسد (Lion)?", options: [{ label: "🐘 Elephant" }, { label: "🦁 Lion", correct: true }, { label: "🐯 Tiger" }, { label: "🐻 Bear" }] },
  { q: "How do you say 'Book' in Arabic?", options: [{ label: "قلم (Qalam)" }, { label: "كتاب (Kitab)", correct: true }, { label: "ورقة (Waraqa)" }, { label: "مكتب (Maktab)" }] },
  { q: "Which color is أحمر (Red)?", options: [{ label: "🔵 Blue" }, { label: "🔴 Red", correct: true }, { label: "🟢 Green" }, { label: "🟡 Yellow" }] },
  { q: "Which animal says صياح (Cock-a-doodle-doo)?", options: [{ label: "🐔 Rooster", correct: true }, { label: "🦆 Duck" }, { label: "🦉 Owl" }, { label: "🦜 Parrot" }] },
  { q: "How do you say 'House' in Arabic?", options: [{ label: "باب (Bab)" }, { label: "بيت (Bayt)", correct: true }, { label: "نافذة (Nafidha)" }, { label: "جدار (Jidar)" }] },
  { q: "Which one is a شجرة (Tree)?", options: [{ label: "🌸 Flower" }, { label: "🌳 Tree", correct: true }, { label: "🌱 Seed" }, { label: "🍂 Leaf" }] },
  { q: "Pick the letter ج (Jeem)", options: [{ label: "ح" }, { label: "خ" }, { label: "ج", correct: true }, { label: "ق" }] },
  { q: "What is 'Apple' in Arabic?", options: [{ label: "تفاح (Tuffah)", correct: true }, { label: "برتقال (Burtuqal)" }, { label: "فراولة (Farawila)" }, { label: "خوخ (Khawkh)" }] },
  { q: "Which one means قمر (Moon)?", options: [{ label: "☀️ Sun" }, { label: "🌙 Moon", correct: true }, { label: "☁️ Cloud" }, { label: "🌈 Rainbow" }] },
  { q: "How do you say 'Pen' in Arabic?", options: [{ label: "كتاب (Kitab)" }, { label: "قلم (Qalam)", correct: true }, { label: "مسطرة (Mistara)" }, { label: "ممحاة (Mimhah)" }] },
  { q: "Which animal is a جمل (Camel)?", options: [{ label: "🐎 Horse" }, { label: "🐪 Camel", correct: true }, { label: "🦓 Zebra" }, { label: "🦒 Giraffe" }] },
  { q: "Pick the letter س (Seen)", options: [{ label: "ش" }, { label: "ص" }, { label: "س", correct: true }, { label: "ز" }] },
  { q: "What is 'Car' in Arabic?", options: [{ label: "طائرة (Ta'ira)" }, { label: "سيارة (Sayyara)", correct: true }, { label: "سفينة (Safina)" }, { label: "دراجة (Darraja)" }] },
  { q: "Which color is أخضر (Green)?", options: [{ label: "🔴 Red" }, { label: "🟢 Green", correct: true }, { label: "🔵 Blue" }, { label: "🟣 Purple" }] },
  { q: "How do you say 'Milk' in Arabic?", options: [{ label: "عصير (Asir)" }, { label: "حليب (Halib)", correct: true }, { label: "ماء (Ma')" }, { label: "قهوة (Qahwa)" }] },
  { q: "Which one is a زهرة (Flower)?", options: [{ label: "🌳 Tree" }, { label: "🌸 Flower", correct: true }, { label: "🌵 Cactus" }, { label: "🎋 Bamboo" }] },
  { q: "Pick the letter م (Meem)", options: [{ label: "ن" }, { label: "ل" }, { label: "م", correct: true }, { label: "و" }] },
  { q: "What is 'Door' in Arabic?", options: [{ label: "نافذة (Nafidha)" }, { label: "باب (Bab)", correct: true }, { label: "مفتاح (Miftah)" }, { label: "قفل (Qufl)" }] },
  { q: "Which animal says زئير (Roar)?", options: [{ label: "🐱 Cat" }, { label: "🦁 Lion", correct: true }, { label: "🐺 Wolf" }, { label: "🐯 Tiger" }] },
  { q: "How do you say 'Hand' in Arabic?", options: [{ label: "رجل (Rijl)" }, { label: "يد (Yad)", correct: true }, { label: "عين (Ayn)" }, { label: "أنف (Anf)" }] },
  { q: "Which color is أزرق (Blue)?", options: [{ label: "🟡 Yellow" }, { label: "🔵 Blue", correct: true }, { label: "🔴 Red" }, { label: "⚪ White" }] },
  { q: "Which one means طائرة (Plane)?", options: [{ label: "🚗 Car" }, { label: "✈️ Plane", correct: true }, { label: "🚢 Ship" }, { label: "🚆 Train" }] },
  { q: "Pick the letter ل (Lam)", options: [{ label: "ك" }, { label: "م" }, { label: "ل", correct: true }, { label: "ن" }] },
  { q: "What is 'School' in Arabic?", options: [{ label: "بيت (Bayt)" }, { label: "مدرسة (Madrasa)", correct: true }, { label: "حديقة (Hadiqa)" }, { label: "مستشفى (Mustashfa)" }] },
  { q: "Which animal is a قطة (Cat)?", options: [{ label: "🐶 Dog" }, { label: "🐱 Cat", correct: true }, { label: "🐹 Hamster" }, { label: "🐰 Rabbit" }] },
  { q: "How do you say 'Big' in Arabic?", options: [{ label: "صغير (Saghir)" }, { label: "كبير (Kabir)", correct: true }, { label: "طويل (Tawil)" }, { label: "قصير (Qasir)" }] },
  { q: "Which color is أصفر (Yellow)?", options: [{ label: "🟣 Purple" }, { label: "🟡 Yellow", correct: true }, { label: "🟠 Orange" }, { label: "🟤 Brown" }] },
  { q: "Which one means سمك (Fish)?", options: [{ label: "🐦 Bird" }, { label: "🐟 Fish", correct: true }, { label: "🐢 Turtle" }, { label: "🦀 Crab" }] },
  { q: "Pick the letter ع (Ayn)", options: [{ label: "غ" }, { label: "ع", correct: true }, { label: "ف" }, { label: "ق" }] },
  { q: "What is 'Bread' in Arabic?", options: [{ label: "ماء (Ma')" }, { label: "خبز (Khubz)", correct: true }, { label: "جبن (Jubn)" }, { label: "لحم (Lahm)" }] },
  { q: "Which animal is a كلب (Dog)?", options: [{ label: "🐱 Cat" }, { label: "🐶 Dog", correct: true }, { label: "🦊 Fox" }, { label: "🐻 Bear" }] },
  { q: "How do you say 'Eye' in Arabic?", options: [{ label: "أذن (Adhun)" }, { label: "عين (Ayn)", correct: true }, { label: "أنف (Anf)" }, { label: "فم (Fam)" }] },
  { q: "Which color is أسود (Black)?", options: [{ label: "⚪ White" }, { label: "⚫ Black", correct: true }, { label: "🔘 Gray" }, { label: "🟡 Yellow" }] },
  { q: "Which one means نجم (Star)?", options: [{ label: "🌙 Moon" }, { label: "⭐ Star", correct: true }, { label: "☀️ Sun" }, { label: "⚡ Bolt" }] },
  { q: "Pick the letter ف (Fa)", options: [{ label: "ق" }, { label: "ف", correct: true }, { label: "ك" }, { label: "ل" }] },
  { q: "What is 'Heart' in Arabic?", options: [{ label: "رأس (Ra's)" }, { label: "قلب (Qalb)", correct: true }, { label: "صدر (Sadr)" }, { label: "بطن (Batn)" }] },
  { q: "Which animal is a عصفور (Bird)?", options: [{ label: "🦇 Bat" }, { label: "🐦 Bird", correct: true }, { label: "🦋 Butterfly" }, { label: "🐝 Bee" }] },
  { q: "How do you say 'Small' in Arabic?", options: [{ label: "كبير (Kabir)" }, { label: "صغير (Saghir)", correct: true }, { label: "قوي (Qawi)" }, { label: "ضعيف (Da'if)" }] },
  { q: "Which color is أبيض (White)?", options: [{ label: "⚫ Black" }, { label: "⚪ White", correct: true }, { label: "🟡 Yellow" }, { label: "🔵 Blue" }] },
  { q: "Which one means نار (Fire)?", options: [{ label: "💧 Water" }, { label: "🔥 Fire", correct: true }, { label: "💨 Air" }, { label: "🧱 Earth" }] },
  { q: "Pick the letter ك (Kaf)", options: [{ label: "ل" }, { label: "ك", correct: true }, { label: "م" }, { label: "ن" }] },
  { q: "What is 'Friend' in Arabic?", options: [{ label: "عدو (Adou)" }, { label: "صديق (Sadiq)", correct: true }, { label: "جار (Jar)" }, { label: "أخ (Akh)" }] },
  { q: "Which animal is a سلحفاة (Turtle)?", options: [{ label: "🦎 Lizard" }, { label: "🐢 Turtle", correct: true }, { label: "🐍 Snake" }, { label: "🐊 Crocodile" }] },
  { q: "How do you say 'Happy' in Arabic?", options: [{ label: "حزين (Hazin)" }, { label: "سعيد (Sa'id)", correct: true }, { label: "غاضب (Ghadib)" }, { label: "خائف (Kha'if)" }] },
  { q: "Which color is برتقالي (Orange)?", options: [{ label: "🔴 Red" }, { label: "🟠 Orange", correct: true }, { label: "🟡 Yellow" }, { label: "🟣 Purple" }] },
];

import { motion } from "framer-motion";

function Quiz() {
  const { addStars, addCoins } = useRewards();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const q = QS[i];

  const choose = (idx: number) => {
    sfx.pop(); setPicked(idx);
    if (q.options[idx].correct) {
      sfx.correct(); celebrate(); addStars(2); addCoins(10);
      setTimeout(() => { setPicked(null); setI((i + 1) % QS.length); }, 1300);
    } else {
      sfx.wrong(); setShake(true);
      setTimeout(() => { setShake(false); setPicked(null); }, 600);
    }
  };

  return (
    <GameShell title="Quiz Time" gradient="bg-gradient-primary">
      <div className="flex-1 flex flex-col gap-5">
        {/* Progress Bar */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-1 text-[10px] font-black text-white uppercase tracking-widest opacity-80">
            <span>Question {i + 1}</span>
            <span>{i + 1} / {QS.length}</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${((i + 1) / QS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <div className={`bg-white text-slate-800 rounded-3xl p-6 shadow-pop text-center font-black text-lg border-2 border-white/20 ${shake ? "animate-shake" : "animate-pop-in"}`}>
          {q.q}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt, idx) => {
            const right = picked === idx && opt.correct;
            const wrong = picked === idx && !opt.correct;
            return (
              <button
                key={idx}
                onClick={() => choose(idx)}
                className={`rounded-3xl py-6 px-3 font-extrabold shadow-pop tap-bounce text-lg
                  ${right ? "bg-green text-white animate-glow" :
                    wrong ? "bg-destructive text-white" :
                    "bg-yellow text-foreground"}`}
              >
                <div className="font-arabic">{opt.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <Mascot mood="cheer" message="You can do it! 🌟" />
      </div>
    </GameShell>
  );
}
