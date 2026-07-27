import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, X } from "lucide-react";
import { namesOfAllah, NameOfAllah } from "@/data/names-of-allah";

export default function NamesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedName, setSelectedName] = useState<NameOfAllah | null>(null);

  const filteredNames = namesOfAllah.filter(
    (name) =>
      name.transliteration.toLowerCase().includes(searchTerm.toLowerCase()) ||
      name.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-4 pt-4 pb-20 space-y-4 animate-fade-in bg-background min-h-screen">
      <div className="flex flex-col items-center justify-center pt-2 pb-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3 text-primary">
          <Heart size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">99 Names of Allah</h1>
        <p className="text-xs text-muted-foreground mt-1 max-w-[250px] mx-auto text-center">
          "And to Allah belong the best names, so invoke Him by them." (7:180)
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search names or meanings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-card border border-border rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm transition-shadow"
        />
      </div>

      <div dir="rtl" className="grid grid-cols-2 gap-3 mt-4">
        {filteredNames.map((name, idx) => (
          <motion.div
            key={name.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => setSelectedName(name)}
            className="islamic-card p-4 flex flex-col items-center justify-center text-center cursor-pointer active:scale-95 transition-transform border border-primary/10 hover:border-primary/30"
          >
            <p className="text-[10px] text-muted-foreground font-semibold mb-1">{name.id}</p>
            <h2 className="font-arabic text-2xl text-primary mb-2 drop-shadow-sm">{name.arabic}</h2>
            <h3 className="text-sm font-bold text-foreground">{name.transliteration}</h3>
            <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{name.meaning}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
            onClick={() => setSelectedName(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-border relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 inset-x-0 h-32 bg-primary/5" />
              <button
                onClick={() => setSelectedName(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground z-10"
              >
                <X size={16} />
              </button>
              
              <div className="relative z-10 flex flex-col items-center text-center pt-4">
                <p className="text-sm font-bold text-primary mb-2 opacity-80">{selectedName.id}</p>
                <h2 className="font-arabic text-5xl text-primary mb-6 drop-shadow-md">{selectedName.arabic}</h2>
                <h3 className="text-xl font-bold text-foreground mb-1">{selectedName.transliteration}</h3>
                <p className="text-sm font-medium text-primary mb-4">{selectedName.meaning}</p>
                
                <div className="w-12 h-1 bg-border rounded-full mb-4" />
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {selectedName.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
