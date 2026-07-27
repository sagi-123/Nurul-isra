import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, ChevronLeft, ChevronRight, Heart, Volume2 } from "lucide-react";
import { ProphetStory } from "@/data/prophets";

interface StoryPlayerProps {
  story: ProphetStory;
  onClose: () => void;
}

const SCENE_DURATION = 8000; // 8 seconds per scene for kids to read

export default function StoryPlayer({ story, onClose }: StoryPlayerProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const totalSlides = story.scenes.length + 1; // Scenes + Moral
  const isMoral = currentIdx === story.scenes.length;

  // Auto-advance logic
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      if (currentIdx < totalSlides - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setIsPlaying(false); // Stop at the end
      }
    }, SCENE_DURATION);

    return () => clearInterval(timer);
  }, [currentIdx, isPlaying, totalSlides]);

  const handleNext = () => {
    if (currentIdx < totalSlides - 1) {
      setCurrentIdx((prev) => prev + 1);
      setIsPlaying(false); // Pause auto-play if manual interaction
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#fdfbf7] text-foreground"
    >
      {/* Header / Progress Bar */}
      <div className="absolute top-0 inset-x-0 z-20 px-4 pt-safe-top">
        <div className="flex gap-1 pt-4 pb-2">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div key={i} className="h-1.5 flex-1 bg-black/10 rounded-full overflow-hidden">
              <motion.div
                initial={false}
                animate={{
                  width: i < currentIdx ? "100%" : i === currentIdx ? (isPlaying ? "100%" : "0%") : "0%",
                }}
                transition={{
                  duration: i === currentIdx && isPlaying ? SCENE_DURATION / 1000 : 0.3,
                  ease: "linear",
                }}
                className={`h-full rounded-full ${isMoral ? "bg-primary" : "bg-white"}`}
                style={{ width: i < currentIdx ? "100%" : "0%" }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
            </button>
            <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white">
              <Volume2 size={18} />
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {!isMoral ? (
            <motion.div
              key={`scene-${currentIdx}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex flex-col"
            >
              {/* Image with Ken Burns effect */}
              <div className="relative flex-1 overflow-hidden">
                <motion.img
                  initial={{ scale: 1.1, x: 0 }}
                  animate={{ scale: 1, x: currentIdx % 2 === 0 ? -10 : 10 }}
                  transition={{ duration: SCENE_DURATION / 1000, ease: "linear" }}
                  src={story.scenes[currentIdx].imageUrl}
                  alt={`Scene ${currentIdx + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#fdfbf7] via-transparent to-black/30" />
              </div>

              {/* Text Area */}
              <div className="h-[35%] bg-[#fdfbf7] rounded-t-3xl -mt-6 relative z-10 p-6 flex flex-col items-center justify-center text-center shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
                  {story.scenes[currentIdx].text}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="moral"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className={`absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br ${story.gradient} text-white`}
            >
              <Heart size={48} className="mb-6 opacity-90 animate-pulse" />
              <h2 className="text-3xl font-bold font-arabic mb-4">The Lesson</h2>
              <p className="text-2xl font-medium leading-relaxed drop-shadow-md">
                {story.moral}
              </p>
              <button
                onClick={onClose}
                className="mt-12 px-8 py-3 bg-white text-black rounded-full font-bold shadow-lg active:scale-95 transition-transform"
              >
                Finish Story
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Overlays (Invisible click areas on sides) */}
      {!isMoral && (
        <>
          <div
            className="absolute left-0 top-1/4 bottom-[35%] w-1/3 z-30 cursor-pointer"
            onClick={handlePrev}
          >
            {currentIdx > 0 && (
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/10 backdrop-blur flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity">
                <ChevronLeft size={24} />
              </div>
            )}
          </div>
          <div
            className="absolute right-0 top-1/4 bottom-[35%] w-1/3 z-30 cursor-pointer"
            onClick={handleNext}
          >
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/10 backdrop-blur flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity">
              <ChevronRight size={24} />
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
