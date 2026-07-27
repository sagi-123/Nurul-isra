import { useState } from "react";
import { motion } from "framer-motion";

type Question = {
    word: string;
    missingIndex: number;
    options: string[];
    correct: string;
};

const QUESTIONS: Question[] = [
    { word: "ق_لم", missingIndex: 1, options: ["ل", "ب", "ن"], correct: "ل" },
    { word: "ك_اب", missingIndex: 1, options: ["ت", "ر", "س"], correct: "ت" },
    { word: "_مر", missingIndex: 0, options: ["ق", "ف", "ك"], correct: "ق" },
    { word: "ب_ت", missingIndex: 1, options: ["ي", "ن", "و"], correct: "ي" },
    { word: "م_جد", missingIndex: 1, options: ["س", "ج", "ل"], correct: "س" },
];

export default function FindMissingLetterGame() {
    const [current, setCurrent] = useState(0);
    const [feedback, setFeedback] = useState<null | "correct" | "wrong">(null);

    const question = QUESTIONS[current];

    const handleAnswer = (letter: string) => {
        // Play letter sound
        const letterData = [
            { char: "ا", id: 1 }, { char: "ب", id: 2 }, { char: "ت", id: 3 }, { char: "ث", id: 4 },
            { char: "ج", id: 5 }, { char: "ح", id: 6 }, { char: "خ", id: 7 }, { char: "د", id: 8 },
            { char: "ذ", id: 9 }, { char: "ر", id: 10 }, { char: "ز", id: 11 }, { char: "س", id: 12 },
            { char: "ش", id: 13 }, { char: "ص", id: 14 }, { char: "ض", id: 15 }, { char: "ط", id: 16 },
            { char: "ظ", id: 17 }, { char: "ع", id: 18 }, { char: "غ", id: 19 }, { char: "ف", id: 20 },
            { char: "ق", id: 21 }, { char: "ك", id: 22 }, { char: "ل", id: 23 }, { char: "م", id: 24 },
            { char: "ن", id: 25 }, { char: "هـ", id: 26 }, { char: "و", id: 27 }, { char: "ي", id: 28 }
        ].find(l => l.char === letter);
        
        if (letterData) {
            new Audio(`/k${letterData.id}.mp3`).play().catch(() => {});
        }

        if (letter === question.correct) {
            setFeedback("correct");
            setTimeout(() => {
                setFeedback(null);
                setCurrent((prev) => (prev + 1) % QUESTIONS.length);
            }, 1200);
        } else {
            setFeedback("wrong");
            setTimeout(() => setFeedback(null), 800);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-yellow-100 to-pink-100 p-6 text-center">
            <h1 className="text-3xl font-bold mb-8">Find the Missing Letter</h1>

            {/* Word */}
            <motion.div
                key={question.word}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-6xl font-bold mb-12 bg-white px-10 py-6 rounded-3xl shadow-lg"
            >
                {question.word}
            </motion.div>

            {/* Options */}
            <div className="flex gap-6">
                {question.options.map((letter) => (
                    <motion.button
                        key={letter}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleAnswer(letter)}
                        className="text-4xl bg-blue-400 text-white w-20 h-20 rounded-full shadow-lg"
                    >
                        {letter}
                    </motion.button>
                ))}
            </div>

            {/* Feedback */}
            {feedback === "correct" && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-10 text-3xl font-bold text-green-600"
                >
                    🎉 Correct!
                </motion.p>
            )}

            {feedback === "wrong" && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-10 text-3xl font-bold text-red-600"
                >
                    Try Again 🙂
                </motion.p>
            )}
        </div>
    );
}