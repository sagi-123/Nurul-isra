import { useState } from "react";
import { motion } from "framer-motion";

const ALPHABET = [
    { char: "ا", id: 1 }, { char: "ب", id: 2 }, { char: "ت", id: 3 }, { char: "ث", id: 4 },
    { char: "ج", id: 5 }, { char: "ح", id: 6 }, { char: "خ", id: 7 }, { char: "د", id: 8 },
    { char: "ذ", id: 9 }, { char: "ر", id: 10 }, { char: "ز", id: 11 }, { char: "س", id: 12 },
    { char: "ش", id: 13 }, { char: "ص", id: 14 }, { char: "ض", id: 15 }, { char: "ط", id: 16 },
    { char: "ظ", id: 17 }, { char: "ع", id: 18 }, { char: "غ", id: 19 }, { char: "ف", id: 20 },
    { char: "ق", id: 21 }, { char: "ك", id: 22 }, { char: "ل", id: 23 }, { char: "م", id: 24 },
    { char: "ن", id: 25 }, { char: "هـ", id: 26 }, { char: "و", id: 27 }, { char: "ي", id: 28 }
];

export default function SoundCheckActivity() {
    const [current, setCurrent] = useState(0);
    const [feedback, setFeedback] = useState<null | "correct" | "wrong">(null);

    const target = ALPHABET[current];

    const playSound = () => {
        new Audio(`/k${target.id}.mp3`).play().catch(() => {});
    };

    const handleAnswer = (letter: typeof target) => {
        if (letter.id === target.id) {
            setFeedback("correct");
            setTimeout(() => {
                setFeedback(null);
                setCurrent(Math.floor(Math.random() * ALPHABET.length));
            }, 1200);
        } else {
            setFeedback("wrong");
            setTimeout(() => setFeedback(null), 800);
        }
    };

    const options = [
        target,
        ALPHABET[(current + 5) % ALPHABET.length],
        ALPHABET[(current + 10) % ALPHABET.length],
    ].sort(() => Math.random() - 0.5);

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-100 to-indigo-100 p-6 text-center">
            <h1 className="text-3xl font-bold mb-8">Sound Check</h1>
            <p className="mb-8 text-muted-foreground text-lg">Listen to the sound and pick the correct letter!</p>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={playSound}
                className="w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center mb-12"
            >
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                </div>
            </motion.button>

            <div className="flex gap-6">
                {options.map((letter) => (
                    <motion.button
                        key={letter.id}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleAnswer(letter)}
                        className="text-4xl bg-white text-blue-600 w-24 h-24 rounded-3xl shadow-lg font-arabic"
                    >
                        {letter.char}
                    </motion.button>
                ))}
            </div>

            {feedback === "correct" && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-3xl font-bold text-green-600">
                    MashaAllah! 🎉
                </motion.p>
            )}

            {feedback === "wrong" && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-3xl font-bold text-red-600">
                    Try Again!
                </motion.p>
            )}
        </div>
    );
}