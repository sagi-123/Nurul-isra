interface ResponseRule {
  keywords: string[];
  responses: string[];
}

const responseLogic: ResponseRule[] = [
  {
    keywords: ["sad", "depressed", "cry", "crying", "broken", "heartbroken", "down"],
    responses: [
      "Do not lose hope, nor be sad. (Quran 3:139)\nAllah is with those who are patient.",
      "Verily, with hardship comes ease. (Quran 94:5)\nThis sadness is temporary, my friend. Allah sees your tears and will replace them with joy.",
      "And He found you lost and guided you. (Quran 93:7)\nEven in your darkest moments, Allah is closer to you than your jugular vein. Talk to Him, He is listening.",
      "The Prophet (ﷺ) said: 'No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that.' (Sahih Bukhari)"
    ]
  },
  {
    keywords: ["anxious", "worry", "worried", "stress", "stressed", "panic", "fear", "scared", "overwhelmed"],
    responses: [
      "Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured. (Quran 13:28)",
      "Do not fear, I am with you; I hear and I see. (Quran 20:46)\nTake a deep breath. Give your worries to the One who controls the universe.",
      "Allah does not burden a soul beyond that it can bear. (Quran 2:286)\nYou are stronger than this anxiety because Allah created you to handle it.",
      "Sufficient for us is Allah, and [He is] the best Disposer of affairs. (Quran 3:173)\nSay 'Hasbunallah wa ni'mal wakeel'. Let go of the illusion of control and trust His plan."
    ]
  },
  {
    keywords: ["happy", "joy", "glad", "excited", "grateful", "blessed", "alhamdulillah"],
    responses: [
      "If you are grateful, I will surely increase you [in favor]. (Quran 14:7)\nAlhamdulillah! May Allah put Barakah in your happiness.",
      "Say, 'In the bounty of Allah and in His mercy - in that let them rejoice.' (Quran 10:58)\nIt is beautiful to see you happy. Always remember who gave you this joy.",
      "The Prophet (ﷺ) said: 'How wonderful is the case of a believer; there is good for him in everything.' (Sahih Muslim)\nKeep this gratitude in your heart always!"
    ]
  },
  {
    keywords: ["lonely", "alone", "isolated", "nobody", "no one"],
    responses: [
      "And We are closer to him than [his] jugular vein. (Quran 50:16)\nYou are never truly alone. The Creator of the heavens and the earth is right beside you.",
      "And He is with you wherever you are. (Quran 57:4)\nWhen you feel no one understands you, speak to Allah. He understands the words you cannot even speak.",
      "He knows what is within the breasts. (Quran 67:13)\nYour silent tears and feelings of isolation are known to Him. Reach out to Him in Sujood."
    ]
  },
  {
    keywords: ["angry", "mad", "furious", "annoyed", "frustrated"],
    responses: [
      "Those who suppress their anger, and forgive other people - assuredly, Allah loves those who do good. (Quran 3:134)\nBreathe. Do not let anger consume your peace.",
      "The Prophet (ﷺ) said: 'The strong man is not the good wrestler, but the strong man is he who controls himself when he is angry.' (Sahih Bukhari)",
      "Seek refuge in Allah from Shaytan. Drink some water, sit down if you are standing, and remember that forgiveness is a trait of the righteous."
    ]
  },
  {
    keywords: ["sin", "sinned", "guilty", "guilt", "mistake", "bad", "forgive", "forgiveness"],
    responses: [
      "Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins.' (Quran 39:53)",
      "Indeed, Allah loves those who are constantly repentant and loves those who purify themselves. (Quran 2:222)\nTurn back to Him. His doors of mercy are always open.",
      "The Prophet (ﷺ) said: 'All the sons of Adam are sinners, but the best of sinners are those who repent often.' (Tirmidhi)"
    ]
  }
];

const defaultResponses = [
  "Allah hears you. Take your time, breathe, and trust in His infinite wisdom. 'And whoever relies upon Allah - then He is sufficient for him.' (Quran 65:3)",
  "Your feelings are valid. Pour your heart out to Him in prayer, for He is As-Sami (The All-Hearing).",
  "Whatever you are going through, remember that this world is a test. Keep your trust in Allah. 'Indeed, what is to come will be better for you than what has gone by.' (Quran 93:4)",
  "Alhamdulillah for everything. Through the highs and lows, keep your tongue moist with the remembrance of Allah."
];

export function getSmartReply(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  // Find all matched categories
  let matchedResponses: string[] = [];
  
  for (const rule of responseLogic) {
    for (const keyword of rule.keywords) {
      // Use regex to match whole words or parts depending on exact needs, 
      // but simple includes works well enough for basic smart detection
      if (lowerMessage.includes(keyword)) {
        matchedResponses = [...matchedResponses, ...rule.responses];
        break; // Match found in this category, move to next category
      }
    }
  }

  if (matchedResponses.length > 0) {
    // Pick a random response from the matched ones
    return matchedResponses[Math.floor(Math.random() * matchedResponses.length)];
  }

  // If no keywords match, return a random default comforting response
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}
