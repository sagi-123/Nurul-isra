import { useState } from "react";
import { motion, Reorder } from "framer-motion";

const ITEMS = [
    { id: 1, char: "أ", name: "Alif" },
    { id: 2, char: "ب", name: "Ba" },
    { id: 3, char: "ت", name: "Ta" },
    { id: 4, char: "ث", name: "Tha" },
];

export default function MatchActivity() {
    const [items, setItems] = useState(ITEMS.sort(() => Math.random() - 0.5));
    const [feedback, setFeedback] = useState<null | "correct">(null);

    const checkOrder = () => {
        const isCorrect = items.every((item, index) => item.id === index + 1);
        if (isCorrect) {
            setFeedback("correct");
            setTimeout(() => {
                setFeedback(null);
                setItems([...ITEMS].sort(() => Math.random() - 0.5));
            }, 2000);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-green-100 to-teal-100 p-6 text-center">
            <h1 className="text-3xl font-bold mb-8">Letter Match</h1>
            <p className="mb-8 text-muted-foreground">Arrange the letters in the correct alphabetical order!</p>

            <Reorder.Group axis="y" values={items} onReorder={setItems} className="flex flex-col gap-4 w-full max-w-xs">
                {items.map((item) => (
                    <Reorder.Item
                        key={item.id}
                        value={item}
                        className="bg-white p-4 rounded-2xl shadow-md cursor-grab active:cursor-grabbing flex justify-between items-center"
                    >
                        <span className="text-4xl font-arabic text-emerald-600">{item.char}</span>
                        <span className="text-xl font-medium text-gray-500">{item.name}</span>
                    </Reorder.Item>
                ))}
            </Reorder.Group>

            <button
                onClick={checkOrder}
                className="mt-12 bg-emerald-500 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-emerald-600 transition-colors"
            >
                Check My Order
            </button>

            {feedback === "correct" && (
                <motion.p initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="mt-10 text-3xl font-bold text-emerald-600">
                    Excellent! 🌟
                </motion.p>
            )}
        </div>
    );
}
