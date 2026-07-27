export interface Hadith {
  id: number;
  narrator: string;
  text: string;
  source: string;
  topic: string;
}

export const dailyHadiths: Hadith[] = [
  {
    id: 1,
    narrator: "Umar bin Al-Khattab",
    text: "I heard the Messenger of Allah (ﷺ) say: 'Actions are but by intentions, and each man will have but that which he intended.'",
    source: "Sahih al-Bukhari 1",
    topic: "Intentions"
  },
  {
    id: 2,
    narrator: "Abu Huraira",
    text: "The Prophet (ﷺ) said, 'A man follows the religion of his friend; so each one should consider whom he makes his friend.'",
    source: "Sunan Abi Dawud 4833",
    topic: "Friendship"
  },
  {
    id: 3,
    narrator: "Abu Yahya Suhaib bin Sinan",
    text: "The Messenger of Allah (ﷺ) said: 'How wonderful is the case of a believer; there is good for him in everything and this applies only to a believer. If prosperity attends him, he expresses gratitude to Allah and that is good for him; and if adversity befalls him, he endures it patiently and that is better for him.'",
    source: "Sahih Muslim 2999",
    topic: "Patience & Gratitude"
  },
  {
    id: 4,
    narrator: "Aisha",
    text: "The Prophet (ﷺ) said: 'The most beloved of deeds to Allah are those that are most consistent, even if it is small.'",
    source: "Sahih al-Bukhari 6464",
    topic: "Consistency"
  },
  {
    id: 5,
    narrator: "Abdullah bin Amr",
    text: "The Prophet (ﷺ) said: 'The merciful are shown mercy by Ar-Rahman. Be merciful on the earth, and you will be shown mercy from Who is above the heavens.'",
    source: "Jami` at-Tirmidhi 1924",
    topic: "Mercy"
  }
];
