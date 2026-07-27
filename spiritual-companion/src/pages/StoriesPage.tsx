import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpenText, ChevronRight } from "lucide-react";
import { prophetStories, prophetStoriesTamil, ProphetStory } from "@/data/prophets";

export default function StoriesPage() {
  const [selectedStory, setSelectedStory] = useState<ProphetStory | null>(null);
  const [language, setLanguage] = useState<"en" | "ta">("en");

  const stories = language === "en" ? prophetStories : prophetStoriesTamil;

  return (
    <div className="px-4 pt-4 pb-6 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <BookOpenText size={24} className="text-primary" />
          <h1 className="font-arabic text-2xl text-foreground">
            {language === "en" ? "Stories of Prophets" : "நபிமார்களின் வரலாறுகள்"}
          </h1>
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground mb-4">
        {language === "en" 
          ? "Discover the beautiful and inspiring stories of the Messengers of Allah." 
          : "அல்லாஹ்வின் தூதர்களின் அழகிய மற்றும் ஊக்கமளிக்கும் வரலாறுகளைக் கண்டறியுங்கள்."}
      </p>

      <div className="flex bg-muted/60 p-1 rounded-xl mb-4 max-w-xs">
        <button
          onClick={() => setLanguage("en")}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            language === "en"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          English
        </button>
        <button
          onClick={() => setLanguage("ta")}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            language === "ta"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          தமிழ்
        </button>
      </div>

      <div className="grid gap-4">
        {stories.map((story) => (
          <motion.div
            key={story.id}
            layoutId={`card-${story.id}`}
            onClick={() => setSelectedStory(story)}
            className={`relative overflow-hidden rounded-2xl cursor-pointer p-5 shadow-md active:scale-95 transition-transform bg-gradient-to-br ${story.gradient}`}
          >
            <motion.div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <motion.h2 layoutId={`title-${story.id}`} className="text-xl font-bold text-white drop-shadow-md">
                  {story.name}
                </motion.h2>
                <motion.p layoutId={`subtitle-${story.id}`} className="text-sm font-medium text-white/90 drop-shadow-sm mt-1">
                  {story.title}
                </motion.p>
              </div>
              <div className="mt-6 flex justify-between items-end">
                <p className="text-xs text-white/80 line-clamp-2 max-w-[80%]">{story.description}</p>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ChevronRight size={16} className="text-white" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          >
            <motion.div
              layoutId={`card-${selectedStory.id}`}
              className={`w-full max-w-lg h-[85vh] bg-card rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-border`}
            >
              <div className={`p-6 bg-gradient-to-br ${selectedStory.gradient} shrink-0 relative`}>
                <button
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/40 transition-colors"
                >
                  <X size={18} />
                </button>
                <motion.h2 layoutId={`title-${selectedStory.id}`} className="text-2xl font-bold text-white mt-4 drop-shadow-md">
                  {selectedStory.name}
                </motion.h2>
                <motion.p layoutId={`subtitle-${selectedStory.id}`} className="text-base font-medium text-white/90 drop-shadow-sm mt-1">
                  {selectedStory.title}
                </motion.p>
              </div>
              
              <div className="p-6 overflow-y-auto flex-1 bg-card space-y-4 pb-20">
                {selectedStory.content.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="text-sm leading-relaxed text-foreground/90"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
