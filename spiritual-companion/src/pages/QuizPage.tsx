import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { quizQuestions } from "@/data/quiz";
import confetti from "canvas-confetti";

export default function QuizPage() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const question = quizQuestions[currentQIndex];
  const isLastQuestion = currentQIndex === quizQuestions.length - 1;

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === question.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#16a34a', '#eab308']
      });
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setShowResult(true);
    } else {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  if (showResult) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    let message = "Good effort!";
    if (percentage === 100) message = "Perfect Mashallah!";
    else if (percentage >= 80) message = "Excellent!";

    return (
      <div className="px-4 pt-10 pb-20 space-y-6 animate-fade-in bg-background min-h-screen flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card p-8 rounded-3xl shadow-xl border border-border max-w-sm w-full"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{percentage}%</h1>
          <h2 className="text-xl font-medium text-primary mb-4">{message}</h2>
          <p className="text-muted-foreground mb-8">
            You scored {score} out of {quizQuestions.length}.
          </p>
          <button
            onClick={handleRestart}
            className="w-full py-4 bg-primary text-primary-foreground rounded-full font-bold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} /> Play Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-20 animate-fade-in bg-background min-h-screen flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3 text-primary">
          <HelpCircle size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Islamic Quiz</h1>
        <p className="text-sm text-muted-foreground mt-1">Test your knowledge</p>
      </div>

      <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
        {/* Progress */}
        <div className="mb-6 flex items-center justify-between text-sm font-medium text-muted-foreground">
          <span>Question {currentQIndex + 1} of {quizQuestions.length}</span>
          <span>Score: {score}</span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-8">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((currentQIndex) / quizQuestions.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1"
          >
            <h2 className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-8">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === question.correctAnswer;
                
                let buttonClass = "bg-card border-border hover:bg-accent/5";
                let icon = null;

                if (isAnswered) {
                  if (isCorrect) {
                    buttonClass = "bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400";
                    icon = <CheckCircle size={18} className="text-emerald-500" />;
                  } else if (isSelected && !isCorrect) {
                    buttonClass = "bg-red-50 border-red-500 text-red-700 dark:bg-red-500/10 dark:text-red-400";
                    icon = <XCircle size={18} className="text-red-500" />;
                  } else {
                    buttonClass = "bg-card border-border opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={isAnswered}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-medium transition-all flex items-center justify-between ${buttonClass} ${isSelected && !isAnswered ? "border-primary" : ""}`}
                  >
                    <span>{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 rounded-2xl bg-primary/5 border border-primary/10"
              >
                <p className="text-sm text-foreground/80 leading-relaxed">
                  <span className="font-bold text-primary mr-2">Explanation:</span>
                  {question.explanation}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 mb-4"
          >
            <button
              onClick={handleNext}
              className="w-full py-4 bg-primary text-primary-foreground rounded-full font-bold shadow-md active:scale-95 transition-all"
            >
              {isLastQuestion ? "See Results" : "Next Question"}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
