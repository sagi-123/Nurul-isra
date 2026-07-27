import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";

const hajjSteps = [
  { title: "1. Ihram", emoji: "🕋", color: "from-emerald-500 to-teal-600",
    desc: "Enter the state of Ihram at the Miqat. Men wear two white seamless cloths. Women wear modest clothing.",
    dua: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ",
    duaEn: "Labbayk Allahumma Labbayk, Labbayka La Shareeka Laka Labbayk",
    meaning: "Here I am, O Allah, here I am. You have no partner, here I am." },
  { title: "2. Tawaf", emoji: "🔄", color: "from-blue-500 to-indigo-600",
    desc: "Circle the Kaaba 7 times counter-clockwise. Start from the Black Stone (Hajr al-Aswad) corner.",
    dua: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    duaEn: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar",
    meaning: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the Fire." },
  { title: "3. Sa'i", emoji: "🏃", color: "from-amber-500 to-orange-600",
    desc: "Walk 7 times between the hills of Safa and Marwa, commemorating Hajar's search for water for baby Ismail.",
    dua: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ",
    duaEn: "Innas-Safa wal-Marwata min sha'a'irillah",
    meaning: "Indeed, Safa and Marwa are among the symbols of Allah." },
  { title: "4. Mina", emoji: "⛺", color: "from-rose-500 to-pink-600",
    desc: "Travel to Mina on the 8th of Dhul Hijjah (Yawm at-Tarwiyah). Spend the day and night praying.",
    dua: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    duaEn: "Allahumma inni as'alukal-huda wat-tuqa wal-'afafa wal-ghina",
    meaning: "O Allah, I ask You for guidance, piety, chastity, and contentment." },
  { title: "5. Arafah", emoji: "🌅", color: "from-violet-500 to-purple-600",
    desc: "The most important day of Hajj! Stand at the plain of Arafat on the 9th of Dhul Hijjah and make intense Dua.",
    dua: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    duaEn: "La ilaha illallahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadeer",
    meaning: "There is no god but Allah alone, with no partner. His is the dominion, His is the praise, and He is able to do all things." },
  { title: "6. Muzdalifah", emoji: "🌙", color: "from-slate-600 to-slate-800",
    desc: "After sunset at Arafah, travel to Muzdalifah. Pray Maghrib and Isha combined. Collect pebbles for Jamarat.",
    dua: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
    duaEn: "Rabbana taqabbal minna innaka antas-Samee'ul-'Aleem",
    meaning: "Our Lord, accept from us. Indeed You are the Hearing, the Knowing." },
  { title: "7. Rami (Stoning)", emoji: "🪨", color: "from-red-500 to-rose-600",
    desc: "Stone the Jamarat (pillars) in Mina. On the 10th, stone only the large pillar (7 pebbles). On the 11th and 12th, stone all three.",
    dua: "بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ",
    duaEn: "Bismillahi, Allahu Akbar",
    meaning: "In the name of Allah, Allah is the Greatest." },
  { title: "8. Sacrifice", emoji: "🐑", color: "from-teal-500 to-cyan-600",
    desc: "Offer an animal sacrifice (Qurbani) on the 10th of Dhul Hijjah — the day of Eid al-Adha.",
    dua: "بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ مِنْكَ وَلَكَ",
    duaEn: "Bismillahi wallahu Akbar, Allahumma minka wa lak",
    meaning: "In the name of Allah, Allah is Greatest. O Allah, this is from You and for You." },
  { title: "9. Tawaf al-Ifadah", emoji: "🕋", color: "from-sky-500 to-blue-600",
    desc: "Return to Mecca and perform the obligatory Tawaf al-Ifadah (Tawaf of the Visit). This is a pillar of Hajj.",
    dua: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
    duaEn: "SubhanAllahi wal-hamdu lillahi wa la ilaha illallahu wallahu Akbar",
    meaning: "Glory be to Allah, praise be to Allah, there is no god but Allah, and Allah is the Greatest." },
  { title: "10. Farewell Tawaf", emoji: "👋", color: "from-amber-600 to-yellow-500",
    desc: "Before leaving Mecca, perform the Farewell Tawaf (Tawaf al-Wida). This is the final act of Hajj.",
    dua: "اللَّهُمَّ إِنَّ الْبَيْتَ بَيْتُكَ، وَالْحَرَمَ حَرَمُكَ، وَالْأَمْنَ أَمْنُكَ",
    duaEn: "Allahumma innal-bayta baytuk, wal-harama haramuk, wal-amna amnuk",
    meaning: "O Allah, this House is Your House, the sanctuary is Your sanctuary, and the safety is Your safety." },
];

export default function HajjGuidePage() {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const current = hajjSteps[step];

  const toggleComplete = () => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(step)) next.delete(step); else next.add(step);
      return next;
    });
  };

  return (
    <div className="px-4 pt-4 pb-24 min-h-screen bg-background flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 mb-3 text-emerald-500">
          <MapPin size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Hajj & Umrah Guide</h1>
        <p className="text-sm text-muted-foreground mt-1">Step-by-step with Duas</p>
      </div>

      {/* Progress dots */}
      <div className="flex items-center justify-center gap-1.5 mb-5">
        {hajjSteps.map((_, i) => (
          <button key={i} onClick={() => setStep(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === step ? "bg-primary scale-125" : completed.has(i) ? "bg-emerald-500" : "bg-muted"}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step}
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
          className="flex-1 flex flex-col max-w-sm mx-auto w-full">

          <div className={`bg-gradient-to-br ${current.color} rounded-3xl p-6 text-white shadow-lg relative overflow-hidden mb-4`}>
            <div className="absolute -top-4 -right-4 text-8xl opacity-20">{current.emoji}</div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-black">{current.title}</h2>
                <button onClick={toggleComplete}
                  className={`p-1.5 rounded-full transition-all ${completed.has(step) ? "bg-white/30" : "bg-white/10"}`}>
                  <CheckCircle size={20} className={completed.has(step) ? "text-white" : "text-white/50"} />
                </button>
              </div>
              <p className="text-sm leading-relaxed opacity-95">{current.desc}</p>
            </div>
          </div>

          <div className="islamic-card p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Dua for this step</h3>
            <p className="font-arabic text-xl text-center text-foreground leading-relaxed">{current.dua}</p>
            <p className="text-sm text-center text-primary font-medium">{current.duaEn}</p>
            <div className="bg-muted/50 p-3 rounded-xl">
              <p className="text-xs text-center text-muted-foreground italic">"{current.meaning}"</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-border bg-card font-medium active:scale-95 transition-all disabled:opacity-30">
              <ChevronLeft size={16} /> Previous
            </button>
            <button onClick={() => setStep(Math.min(hajjSteps.length - 1, step + 1))} disabled={step === hajjSteps.length - 1}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground font-bold shadow-md active:scale-95 transition-all disabled:opacity-30">
              Next <ChevronRight size={16} />
            </button>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-4">
            {completed.size} of {hajjSteps.length} steps completed
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
