export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  // 1-10: Prophets
  { id: 1, question: "Who was the first Prophet of Islam?", options: ["Ibrahim (AS)", "Muhammad (SAW)", "Adam (AS)", "Musa (AS)"], correctAnswer: 2, explanation: "Adam (AS) was the first human being and the first Prophet created by Allah." },
  { id: 2, question: "Which Prophet built the Kaaba in Mecca?", options: ["Adam (AS)", "Ibrahim (AS)", "Musa (AS)", "Isa (AS)"], correctAnswer: 1, explanation: "Prophet Ibrahim (AS) and his son Ismail (AS) built the Kaaba." },
  { id: 3, question: "Which Prophet had the ability to speak to animals?", options: ["Yusuf (AS)", "Sulaiman (AS)", "Isa (AS)", "Dawud (AS)"], correctAnswer: 1, explanation: "Prophet Sulaiman (AS) was given the miracle to understand and speak to animals." },
  { id: 4, question: "Which Prophet was swallowed by a whale?", options: ["Yunus (AS)", "Yusuf (AS)", "Ayyub (AS)", "Nuh (AS)"], correctAnswer: 0, explanation: "Prophet Yunus (AS) was swallowed by a whale after leaving his people." },
  { id: 5, question: "Which Prophet was known for his incredible patience during extreme illness and loss?", options: ["Ayyub (AS)", "Yaqoob (AS)", "Zakariyya (AS)", "Yahya (AS)"], correctAnswer: 0, explanation: "Prophet Ayyub (AS) (Job) is famous for his patience during his severe trials." },
  { id: 6, question: "Which Prophet was thrown into a blazing fire but survived unharmed?", options: ["Musa (AS)", "Ibrahim (AS)", "Isa (AS)", "Lut (AS)"], correctAnswer: 1, explanation: "Allah commanded the fire to be cool and safe for Prophet Ibrahim (AS)." },
  { id: 7, question: "Which Prophet's staff turned into a snake?", options: ["Dawud (AS)", "Musa (AS)", "Harun (AS)", "Sulaiman (AS)"], correctAnswer: 1, explanation: "Prophet Musa (AS) was given the miracle of his staff turning into a serpent." },
  { id: 8, question: "Which Prophet was given the ability to heal the blind and lepers?", options: ["Musa (AS)", "Muhammad (SAW)", "Isa (AS)", "Dawud (AS)"], correctAnswer: 2, explanation: "By Allah's permission, Prophet Isa (AS) healed the sick and brought the dead to life." },
  { id: 9, question: "Which Prophet was sold into slavery by his own brothers?", options: ["Ismail (AS)", "Ishaq (AS)", "Yusuf (AS)", "Idris (AS)"], correctAnswer: 2, explanation: "Prophet Yusuf (AS) was thrown into a well and sold by his jealous brothers." },
  { id: 10, question: "Which Prophet built an Ark to save believers from a great flood?", options: ["Nuh (AS)", "Lut (AS)", "Hud (AS)", "Salih (AS)"], correctAnswer: 0, explanation: "Prophet Nuh (AS) built the Ark at Allah's command." },

  // 11-20: Quran
  { id: 11, question: "How many Surahs (chapters) are in the Quran?", options: ["110", "112", "114", "116"], correctAnswer: 2, explanation: "The Quran contains 114 Surahs." },
  { id: 12, question: "What is the longest Surah in the Quran?", options: ["Surah Al-Imran", "Surah Al-Baqarah", "Surah Yaseen", "Surah Al-Kahf"], correctAnswer: 1, explanation: "Surah Al-Baqarah is the longest Surah, containing 286 verses." },
  { id: 13, question: "Which Surah is known as the 'Heart of the Quran'?", options: ["Surah Ar-Rahman", "Surah Al-Mulk", "Surah Yaseen", "Surah Al-Fatiha"], correctAnswer: 2, explanation: "Prophet Muhammad (SAW) referred to Surah Yaseen as the heart of the Quran." },
  { id: 14, question: "What is the shortest Surah in the Quran?", options: ["Surah Al-Asr", "Surah Al-Ikhlas", "Surah Al-Kauthar", "Surah An-Nas"], correctAnswer: 2, explanation: "Surah Al-Kauthar is the shortest Surah, containing only 3 verses." },
  { id: 15, question: "Which Surah does not begin with 'Bismillah'?", options: ["Surah At-Tawbah", "Surah Al-Anfal", "Surah Maryam", "Surah Yusuf"], correctAnswer: 0, explanation: "Surah At-Tawbah is the only Surah that does not start with Bismillah." },
  { id: 16, question: "Over how many years was the Quran revealed?", options: ["10 years", "23 years", "33 years", "40 years"], correctAnswer: 1, explanation: "The Quran was revealed over a period of approximately 23 years." },
  { id: 17, question: "Which Angel brought the revelation of the Quran to Prophet Muhammad (SAW)?", options: ["Mikaeel", "Israfeel", "Azraeel", "Jibreel"], correctAnswer: 3, explanation: "Angel Jibreel (Gabriel) was tasked with bringing the revelation." },
  { id: 18, question: "What is the first word revealed in the Quran?", options: ["Bismillah", "Alhamdulillah", "Iqra (Read)", "Qul (Say)"], correctAnswer: 2, explanation: "The first revealed word was 'Iqra', meaning 'Read'." },
  { id: 19, question: "Which Surah is considered one-third of the Quran?", options: ["Surah Al-Ikhlas", "Surah Al-Fatiha", "Surah Al-Falaq", "Surah An-Nas"], correctAnswer: 0, explanation: "The Prophet (SAW) said that reciting Surah Al-Ikhlas is equal to reciting one-third of the Quran." },
  { id: 20, question: "What is the greatest verse in the Quran?", options: ["Ayat an-Nur", "Ayatul Kursi", "Verse of Debt", "The last verses of Baqarah"], correctAnswer: 1, explanation: "Ayatul Kursi (Verse of the Throne) is considered the greatest verse." },

  // 21-30: Seerah (Life of Prophet Muhammad SAW)
  { id: 21, question: "In which city was Prophet Muhammad (SAW) born?", options: ["Medina", "Jerusalem", "Mecca", "Taif"], correctAnswer: 2, explanation: "Prophet Muhammad (SAW) was born in Mecca in the Year of the Elephant." },
  { id: 22, question: "What was the name of the Prophet's (SAW) mother?", options: ["Khadijah", "Aisha", "Aminah", "Fatimah"], correctAnswer: 2, explanation: "His mother's name was Aminah bint Wahb." },
  { id: 23, question: "How old was Prophet Muhammad (SAW) when he received the first revelation?", options: ["30", "35", "40", "50"], correctAnswer: 2, explanation: "He was 40 years old when Angel Jibreel came to him in the Cave of Hira." },
  { id: 24, question: "Who was the first woman to accept Islam?", options: ["Aisha", "Fatimah", "Sumayyah", "Khadijah"], correctAnswer: 3, explanation: "Khadijah (RA), the Prophet's wife, was the first person to accept Islam." },
  { id: 25, question: "What is the migration of the Prophet (SAW) from Mecca to Medina called?", options: ["Isra", "Mi'raj", "Hijrah", "Umrah"], correctAnswer: 2, explanation: "The Hijrah marks the beginning of the Islamic calendar." },
  { id: 26, question: "What was the first battle fought by the Muslims?", options: ["Battle of Uhud", "Battle of Badr", "Battle of Khandaq", "Battle of Khaybar"], correctAnswer: 1, explanation: "The Battle of Badr was the first major battle, where 313 Muslims were victorious." },
  { id: 27, question: "Who was the close friend of the Prophet (SAW) that accompanied him during the Hijrah?", options: ["Umar (RA)", "Ali (RA)", "Uthman (RA)", "Abu Bakr (RA)"], correctAnswer: 3, explanation: "Abu Bakr (RA) accompanied the Prophet (SAW) and hid with him in the Cave of Thawr." },
  { id: 28, question: "What is the name of the Prophet's (SAW) camel?", options: ["Buraq", "Qaswa", "Duldul", "Ya'fur"], correctAnswer: 1, explanation: "Al-Qaswa was the Prophet's famous camel." },
  { id: 29, question: "In which month was the Prophet (SAW) born?", options: ["Ramadan", "Muharram", "Rabi' al-Awwal", "Shawwal"], correctAnswer: 2, explanation: "He was born in the month of Rabi' al-Awwal." },
  { id: 30, question: "How many sons did Prophet Muhammad (SAW) have?", options: ["None", "Two", "Three", "Four"], correctAnswer: 2, explanation: "He had three sons: Qasim, Abdullah, and Ibrahim. All passed away in childhood." },

  // 31-40: Pillars of Islam & Iman
  { id: 31, question: "What is the first Pillar of Islam?", options: ["Salah (Prayer)", "Zakat (Charity)", "Hajj (Pilgrimage)", "Shahada (Faith)"], correctAnswer: 3, explanation: "The Shahada (declaration of faith) is the foundational pillar of Islam." },
  { id: 32, question: "How many compulsory daily prayers are there?", options: ["3", "5", "7", "10"], correctAnswer: 1, explanation: "There are 5 daily obligatory prayers in Islam." },
  { id: 33, question: "During which month do Muslims fast?", options: ["Rajab", "Sha'ban", "Ramadan", "Dhul-Hijjah"], correctAnswer: 2, explanation: "Fasting during the month of Ramadan is the fourth pillar of Islam." },
  { id: 34, question: "What is the percentage of wealth given annually for Zakat?", options: ["1.5%", "2.5%", "5%", "10%"], correctAnswer: 1, explanation: "Zakat is typically calculated as 2.5% of qualifying wealth." },
  { id: 35, question: "Where is the Hajj pilgrimage performed?", options: ["Jerusalem", "Medina", "Mecca", "Cairo"], correctAnswer: 2, explanation: "Hajj is performed in Mecca, surrounding the Kaaba." },
  { id: 36, question: "How many Pillars of Iman (Faith) are there?", options: ["5", "6", "7", "99"], correctAnswer: 1, explanation: "There are 6 pillars of faith: Belief in Allah, Angels, Books, Prophets, Day of Judgment, and Divine Decree." },
  { id: 37, question: "What is the Arabic term for the 'Day of Judgment'?", options: ["Yawm al-Qiyamah", "Yawm al-Jumu'ah", "Yawm al-Arafah", "Yawm al-Eid"], correctAnswer: 0, explanation: "Yawm al-Qiyamah means the Day of Resurrection or Judgment." },
  { id: 38, question: "Which of these is NOT an Islamic holy book?", options: ["Tawrat (Torah)", "Zabur (Psalms)", "Injeel (Gospel)", "Vedas"], correctAnswer: 3, explanation: "The Vedas are Hindu texts. The other three were revealed to Islamic Prophets." },
  { id: 39, question: "Which angel is responsible for blowing the trumpet to signal the end of the world?", options: ["Jibreel", "Mikaeel", "Israfeel", "Azraeel"], correctAnswer: 2, explanation: "Angel Israfeel will blow the trumpet (Soor) to initiate the Day of Judgment." },
  { id: 40, question: "What does 'Tawheed' mean?", options: ["Prayer", "Fasting", "Oneness of Allah", "Charity"], correctAnswer: 2, explanation: "Tawheed is the core Islamic concept of the indivisible oneness of Allah." },

  // 41-50: Islamic History & Companions
  { id: 41, question: "Who was the first Caliph of Islam after the Prophet (SAW)?", options: ["Umar (RA)", "Uthman (RA)", "Ali (RA)", "Abu Bakr (RA)"], correctAnswer: 3, explanation: "Abu Bakr as-Siddiq (RA) became the first Caliph." },
  { id: 42, question: "Which companion is known as 'Al-Farooq'?", options: ["Abu Bakr (RA)", "Umar (RA)", "Uthman (RA)", "Ali (RA)"], correctAnswer: 1, explanation: "Umar ibn Al-Khattab (RA) was given the title Al-Farooq, meaning 'the one who distinguishes truth from falsehood'." },
  { id: 43, question: "Which companion compiled the entire Quran into a single book?", options: ["Zayd bin Thabit (RA)", "Abu Huraira (RA)", "Khalid bin Walid (RA)", "Bilal (RA)"], correctAnswer: 0, explanation: "Zayd bin Thabit (RA) was tasked with gathering and compiling the Quran." },
  { id: 44, question: "Who was the first Mu'adhin (caller to prayer) in Islam?", options: ["Ali (RA)", "Ammar (RA)", "Bilal (RA)", "Salman (RA)"], correctAnswer: 2, explanation: "Bilal ibn Rabah (RA), a freed Abyssinian slave, was appointed as the first Mu'adhin." },
  { id: 45, question: "Which Caliph married two daughters of the Prophet (SAW)?", options: ["Abu Bakr (RA)", "Umar (RA)", "Uthman (RA)", "Ali (RA)"], correctAnswer: 2, explanation: "Uthman bin Affan (RA) was known as 'Dhun-Nurayn' (Possessor of Two Lights) for this reason." },
  { id: 46, question: "Who is known as the 'Sword of Allah'?", options: ["Ali (RA)", "Hamza (RA)", "Khalid bin Walid (RA)", "Umar (RA)"], correctAnswer: 2, explanation: "Khalid bin Walid (RA) was an undefeated military commander given this title by the Prophet." },
  { id: 47, question: "Which battle saw the Muslims dig a trench to defend Medina?", options: ["Badr", "Uhud", "Khandaq", "Mut'ah"], correctAnswer: 2, explanation: "The Battle of Khandaq (The Trench) involved digging a trench around Medina." },
  { id: 48, question: "Who suggested digging the trench?", options: ["Umar (RA)", "Ali (RA)", "Salman Al-Farsi (RA)", "Abu Bakr (RA)"], correctAnswer: 2, explanation: "Salman the Persian (RA) suggested this Persian military tactic." },
  { id: 49, question: "Which companion narrated the most Hadiths?", options: ["Aisha (RA)", "Abdullah bin Umar (RA)", "Abu Huraira (RA)", "Anas bin Malik (RA)"], correctAnswer: 2, explanation: "Abu Huraira (RA) narrated over 5,000 Hadiths." },
  { id: 50, question: "What was the name of the treaty signed between Muslims and the Quraysh?", options: ["Treaty of Versailles", "Treaty of Hudaibiyah", "Treaty of Medina", "Treaty of Taif"], correctAnswer: 1, explanation: "The Treaty of Hudaibiyah was a pivotal 10-year peace agreement." },

  // 51-60: Places & General Knowledge
  { id: 51, question: "What is the third holiest site in Islam?", options: ["Al-Masjid an-Nabawi", "Masjid al-Haram", "Al-Aqsa Mosque", "Quba Mosque"], correctAnswer: 2, explanation: "Al-Aqsa Mosque in Jerusalem is the third holiest site." },
  { id: 52, question: "Where is the Prophet's Mosque (Al-Masjid an-Nabawi) located?", options: ["Mecca", "Medina", "Jerusalem", "Damascus"], correctAnswer: 1, explanation: "It is located in the city of Medina." },
  { id: 53, question: "What was the first mosque built in Islam?", options: ["Masjid al-Haram", "Al-Aqsa", "Quba Mosque", "Masjid an-Nabawi"], correctAnswer: 2, explanation: "Quba Mosque was the first mosque built by the Prophet (SAW) near Medina." },
  { id: 54, question: "What is the name of the spring of water in Jannah (Paradise)?", options: ["Zamzam", "Al-Kauthar", "Salsabil", "Tasneem"], correctAnswer: 1, explanation: "Al-Kauthar is a river of abundance in Jannah promised to the Prophet (SAW)." },
  { id: 55, question: "During which night was the Quran first revealed?", options: ["Night of Isra", "Night of Mi'raj", "Laylat al-Qadr", "Day of Arafah"], correctAnswer: 2, explanation: "Laylat al-Qadr (The Night of Decree) in Ramadan is when the revelation began." },
  { id: 56, question: "What direction do Muslims face when praying?", options: ["East", "West", "The Qibla (Kaaba)", "Jerusalem"], correctAnswer: 2, explanation: "Muslims face the Qibla, which is the Kaaba in Mecca." },
  { id: 57, question: "What is the Arabic word for angels?", options: ["Jinn", "Malaikah", "Nabi", "Rasul"], correctAnswer: 1, explanation: "Malaikah is the Arabic plural for angels." },
  { id: 58, question: "Which of these is NOT one of the 4 sacred months?", options: ["Muharram", "Rajab", "Ramadan", "Dhul-Qadah"], correctAnswer: 2, explanation: "Ramadan is holy, but the 4 sacred months (Ashhur al-Hurum) are Muharram, Rajab, Dhul-Qadah, and Dhul-Hijjah." },
  { id: 59, question: "What is the name of the gate of Jannah for those who fast?", options: ["Ar-Rayyan", "Al-Firdaus", "Al-Kauthar", "As-Salam"], correctAnswer: 0, explanation: "Ar-Rayyan is a special gate in Paradise reserved exclusively for those who fast." },
  { id: 60, question: "What is the highest level of Jannah?", options: ["Jannat al-Adn", "Jannat al-Naeem", "Jannatul Firdaus", "Dar al-Salam"], correctAnswer: 2, explanation: "Jannatul Firdaus is the highest and most supreme level of Paradise." },

  // 61-70: Prophets (Advanced)
  { id: 61, question: "Which Prophet is mentioned the most times by name in the Quran?", options: ["Muhammad (SAW)", "Ibrahim (AS)", "Isa (AS)", "Musa (AS)"], correctAnswer: 3, explanation: "Prophet Musa (AS) is mentioned by name 136 times in the Quran." },
  { id: 62, question: "Who was the father of Prophet Yahya (AS)?", options: ["Zakariyya (AS)", "Isa (AS)", "Imran", "Harun (AS)"], correctAnswer: 0, explanation: "Prophet Zakariyya (AS) was the father of Yahya (AS)." },
  { id: 63, question: "Which Prophet was sent to the people of 'Aad?", options: ["Salih (AS)", "Hud (AS)", "Lut (AS)", "Shu'ayb (AS)"], correctAnswer: 1, explanation: "Prophet Hud (AS) was sent to the arrogant people of 'Aad." },
  { id: 64, question: "Which Prophet was sent to the people of Thamud?", options: ["Salih (AS)", "Hud (AS)", "Nuh (AS)", "Lut (AS)"], correctAnswer: 0, explanation: "Prophet Salih (AS) was sent to Thamud, bringing the miracle of the she-camel." },
  { id: 65, question: "What was the name of Prophet Ibrahim's (AS) father?", options: ["Terah", "Azar", "Imran", "Harun"], correctAnswer: 1, explanation: "His father (or uncle) who sculpted idols was named Azar." },
  { id: 66, question: "Which Prophet is known as 'Zun-Nun'?", options: ["Yusuf (AS)", "Yunus (AS)", "Ayyub (AS)", "Nuh (AS)"], correctAnswer: 1, explanation: "Zun-Nun (Man of the Fish) refers to Prophet Yunus (AS)." },
  { id: 67, question: "Which Prophet worked as a carpenter?", options: ["Isa (AS)", "Musa (AS)", "Zakariyya (AS)", "Dawud (AS)"], correctAnswer: 2, explanation: "Prophet Zakariyya (AS) earned his living as a carpenter." },
  { id: 68, question: "Which Prophet softened iron with his hands?", options: ["Dawud (AS)", "Sulaiman (AS)", "Musa (AS)", "Ayyub (AS)"], correctAnswer: 0, explanation: "Allah made iron soft for Prophet Dawud (AS) to make armor." },
  { id: 69, question: "Who was the brother of Prophet Musa (AS)?", options: ["Harun (AS)", "Yusha", "Imran", "Lut (AS)"], correctAnswer: 0, explanation: "Prophet Harun (Aaron) was the older brother of Musa (AS)." },
  { id: 70, question: "Which Prophet's followers were transformed into apes and pigs?", options: ["Isa (AS)", "Musa (AS)", "Dawud (AS)", "Salih (AS)"], correctAnswer: 1, explanation: "A group of Israelites who broke the Sabbath during Musa's/Dawud's time were cursed." },

  // 71-80: Quran & Hadith (Advanced)
  { id: 71, question: "What does 'Al-Baqarah' mean?", options: ["The Table", "The Women", "The Cow", "The Family"], correctAnswer: 2, explanation: "Al-Baqarah translates to 'The Cow', referring to the story of the Israelites." },
  { id: 72, question: "Which Surah was revealed completely at one time?", options: ["Al-Fatiha", "Al-Baqarah", "Al-An'am", "Al-Ikhlas"], correctAnswer: 2, explanation: "Surah Al-An'am was revealed all at once accompanied by 70,000 angels." },
  { id: 73, question: "Which Surah contains two 'Bismillahs'?", options: ["An-Naml", "Al-Baqarah", "Al-Kahf", "Yaseen"], correctAnswer: 0, explanation: "Surah An-Naml has one at the start and one inside a letter from Sulaiman (AS)." },
  { id: 74, question: "What does the word 'Quran' literally mean?", options: ["The Book", "The Recitation", "The Guidance", "The Truth"], correctAnswer: 1, explanation: "'Quran' comes from the root 'Qara'a', meaning 'to read' or 'the recitation'." },
  { id: 75, question: "How many Sajdah (prostration) verses are there in the Quran?", options: ["11", "13", "14", "15"], correctAnswer: 3, explanation: "There are 15 places in the Quran where a prostration is recommended." },
  { id: 76, question: "What is the most authentic book of Hadith?", options: ["Sahih Muslim", "Sahih al-Bukhari", "Sunan Abu Dawud", "Muwatta Imam Malik"], correctAnswer: 1, explanation: "Sahih al-Bukhari is unanimously considered the most authentic book after the Quran." },
  { id: 77, question: "Who authored 'Riyad as-Salihin'?", options: ["Imam Bukhari", "Imam Muslim", "Imam Nawawi", "Imam Ghazali"], correctAnswer: 2, explanation: "Imam Yahya ibn Sharaf al-Nawawi authored this famous hadith collection." },
  { id: 78, question: "What is the term for the chain of narrators in a Hadith?", options: ["Matn", "Isnad", "Tafsir", "Fiqh"], correctAnswer: 1, explanation: "The Isnad (or Sanad) is the chain of narrators authenticating a Hadith." },
  { id: 79, question: "What does 'Tafsir' mean?", options: ["Memorization", "Translation", "Exegesis/Explanation", "Recitation"], correctAnswer: 2, explanation: "Tafsir is the detailed explanation and interpretation of the Quran." },
  { id: 80, question: "Which Surah should be recited every Friday for protection?", options: ["Surah Yaseen", "Surah Al-Mulk", "Surah Al-Kahf", "Surah Ar-Rahman"], correctAnswer: 2, explanation: "Reciting Surah Al-Kahf on Friday protects one from the Dajjal." },

  // 81-90: Fiqh & Daily Practices
  { id: 81, question: "What is the Arabic term for ritual purification before prayer?", options: ["Ghusl", "Wudu", "Tayammum", "Zakat"], correctAnswer: 1, explanation: "Wudu is the ablution performed before Salah." },
  { id: 82, question: "If water is unavailable, what is the alternative to Wudu?", options: ["Ghusl", "Istinja", "Tayammum", "Masah"], correctAnswer: 2, explanation: "Tayammum is dry ablution using clean earth or dust." },
  { id: 83, question: "How many Rakat (units) are in the obligatory Maghrib prayer?", options: ["2", "3", "4", "5"], correctAnswer: 1, explanation: "The Maghrib (sunset) prayer consists of 3 obligatory Rakats." },
  { id: 84, question: "What is the voluntary prayer performed late at night called?", options: ["Ishraq", "Duha", "Tahajjud", "Witr"], correctAnswer: 2, explanation: "Tahajjud is the highly rewarded voluntary night prayer." },
  { id: 85, question: "What is the penalty for intentionally breaking a fast in Ramadan without excuse?", options: ["Kaffarah", "Fidyah", "Sadaqah", "Zakat"], correctAnswer: 0, explanation: "Kaffarah (expiation) is required, which involves fasting 60 days or feeding 60 poor people." },
  { id: 86, question: "What is the tax given at the end of Ramadan called?", options: ["Zakat al-Mal", "Zakat al-Fitr", "Sadaqah Jariyah", "Khums"], correctAnswer: 1, explanation: "Zakat al-Fitr is given before Eid prayers to ensure everyone can celebrate." },
  { id: 87, question: "Which direction (Qibla) do Muslims currently face in prayer?", options: ["Al-Aqsa Mosque", "The Kaaba in Mecca", "Mount Sinai", "Medina"], correctAnswer: 1, explanation: "Muslims face the Kaaba. Originally it was Al-Aqsa, but Allah changed it to the Kaaba." },
  { id: 88, question: "What is the call to prayer called?", options: ["Iqamah", "Adhan", "Khutbah", "Takbeer"], correctAnswer: 1, explanation: "The Adhan is the public call to prayer." },
  { id: 89, question: "What is the sermon given during Friday prayers called?", options: ["Dars", "Bayan", "Khutbah", "Halaqah"], correctAnswer: 2, explanation: "The Khutbah is the obligatory sermon delivered before the Jumu'ah prayer." },
  { id: 90, question: "What is the Arabic word for permitted/lawful?", options: ["Haram", "Makruh", "Halal", "Mubah"], correctAnswer: 2, explanation: "Halal refers to anything that is permitted under Islamic law." },

  // 91-100: Deep Cuts & Miscellaneous
  { id: 91, question: "What was the name of the Prophet's (SAW) wet nurse?", options: ["Khadijah", "Aminah", "Halimah", "Sumayyah"], correctAnswer: 2, explanation: "Halimah as-Sa'diyah nursed and cared for the Prophet (SAW) in his infancy." },
  { id: 92, question: "Which uncle of the Prophet (SAW) was cursed in the Quran?", options: ["Abu Talib", "Hamza", "Abbas", "Abu Lahab"], correctAnswer: 3, explanation: "Abu Lahab and his wife were cursed in Surah Al-Masad." },
  { id: 93, question: "Who was the adopted son of Prophet Muhammad (SAW)?", options: ["Ali bin Abi Talib", "Zaid bin Harithah", "Usama bin Zaid", "Anas bin Malik"], correctAnswer: 1, explanation: "Zaid bin Harithah (RA) was adopted by the Prophet before adoption was reformed in Islam." },
  { id: 94, question: "What is the name of the bridge everyone must cross on Judgment Day?", options: ["Al-Kawthar", "As-Sirat", "Al-Mizan", "Al-Araf"], correctAnswer: 1, explanation: "As-Sirat is the bridge over Hellfire that leads to Paradise." },
  { id: 95, question: "What is the weighing scale on the Day of Judgment called?", options: ["Al-Qalam", "Al-Mizan", "Al-Kursi", "Al-Arsh"], correctAnswer: 1, explanation: "Al-Mizan is the scale of justice where deeds will be weighed." },
  { id: 96, question: "Which companion was given the title 'The Keeper of the Secrets'?", options: ["Abu Ubaidah", "Hudhaifah bin Al-Yaman", "Khalid bin Walid", "Amr ibn al-Aas"], correctAnswer: 1, explanation: "Hudhaifah (RA) was entrusted with the names of the hypocrites by the Prophet." },
  { id: 97, question: "In which year of Hijrah did the conquest of Mecca occur?", options: ["6 AH", "8 AH", "10 AH", "12 AH"], correctAnswer: 1, explanation: "The peaceful conquest of Mecca occurred in the 8th year after Hijrah." },
  { id: 98, question: "Which insect has a Surah named after it in the Quran?", options: ["Spider (Al-Ankabut)", "Ant (An-Naml)", "Bee (An-Nahl)", "All of the above"], correctAnswer: 3, explanation: "The Spider, the Ant, and the Bee all have Surahs named after them." },
  { id: 99, question: "How many names/attributes of Allah are commonly memorized?", options: ["99", "100", "114", "313"], correctAnswer: 0, explanation: "There are 99 well-known Names of Allah (Asma ul Husna)." },
  { id: 100, question: "What does 'Islam' literally mean?", options: ["Peace", "Submission", "Faith", "Both Peace & Submission"], correctAnswer: 3, explanation: "Islam is derived from the root word 'Salam', meaning peace, and implies voluntary submission to Allah." }
];
