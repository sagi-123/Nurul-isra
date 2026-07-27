export type Sticker = {
  id: string;
  emoji: string;
  name: string;
  arabic: string;
};

export const ALL_STICKERS: Sticker[] = [
  { id: "lion", emoji: "🦁", name: "Golden Lion", arabic: "أسد ذهبي" },
  { id: "moon", emoji: "🌙", name: "Glowing Moon", arabic: "قمر مضيء" },
  { id: "star", emoji: "⭐", name: "Magic Star", arabic: "نجمة سحرية" },
  { id: "camel", emoji: "🐪", name: "Desert Camel", arabic: "جمل الصحراء" },
  { id: "palm", emoji: "🌴", name: "Green Palm", arabic: "نخلة خضراء" },
  { id: "flower", emoji: "🌸", name: "Cherry Blossom", arabic: "زهرة الربيع" },
  { id: "butterfly", emoji: "🦋", name: "Blue Butterfly", arabic: "فراشة زرقاء" },
  { id: "fish", emoji: "🐠", name: "Rainbow Fish", arabic: "سمكة قوس قزح" },
  { id: "bird", emoji: "🦜", name: "Happy Parrot", arabic: "ببغاء سعيد" },
  { id: "rabbit", emoji: "🐰", name: "Swift Rabbit", arabic: "أرنب سريع" },
  { id: "turtle", emoji: "🐢", name: "Wise Turtle", arabic: "سلحفاة حكيمة" },
  { id: "elephant", emoji: "🐘", name: "Strong Elephant", arabic: "فيل قوي" },
  { id: "rocket", emoji: "🚀", name: "Space Rocket", arabic: "صاروخ فضائي" },
  { id: "ufo", emoji: "🛸", name: "Shiny UFO", arabic: "مركبة فضائية" },
  { id: "alien", emoji: "👽", name: "Friendly Alien", arabic: "فضائي صديق" },
  { id: "gift", emoji: "🎁", name: "Surprise Gift", arabic: "هدية مفاجئة" },
  { id: "cake", emoji: "🍰", name: "Sweet Cake", arabic: "كعكة حلوة" },
  { id: "icecream", emoji: "🍦", name: "Cool Ice Cream", arabic: "آيس كريم بارد" },
  { id: "sun", emoji: "☀️", name: "Bright Sun", arabic: "شمس ساطعة" },
  { id: "rainbow", emoji: "🌈", name: "Magic Rainbow", arabic: "قوس قزح سحري" },
];
