export interface ColoringScene {
  id: string;
  title: string;
  arabicTitle: string;
  dua: string;
  paths: { id: string; d: string; label: string }[];
}

export const coloringScenes: ColoringScene[] = [
  {
    id: "masjid",
    title: "The Beautiful Masjid",
    arabicTitle: "المسجد الجميل",
    dua: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    paths: [
      { id: "sky", d: "M0 0h500v300H0z", label: "Sky" },
      { id: "dome", d: "M150 200 a100 100 0 0 1 200 0 Z", label: "Dome" },
      { id: "minaret", d: "M100 50h40v200h-40z", label: "Minaret" },
      { id: "minaret-top", d: "M100 50l20-30 20 30z", label: "Minaret Top" },
      { id: "door", d: "M220 250h60v50h-60z", label: "Door" },
      { id: "crescent", d: "M360 40a40 40 0 1 0 50 50 35 35 0 1 1-50-50", label: "Moon" }
    ]
  },
  {
    id: "sleep",
    title: "Goodnight Dua",
    arabicTitle: "دعاء النوم",
    dua: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    paths: [
      { id: "sky", d: "M0 0h500v500H0z", label: "Night Sky" },
      { id: "moon", d: "M400 100a80 80 0 1 0 100 100 70 70 0 1 1-100-100", label: "Large Moon" },
      { id: "star1", d: "M100 100l5 15h15l-12 10 5 15-13-10-13 10 5-15-12-10h15z", label: "Star" },
      { id: "window-frame", d: "M50 300h200v150H50z", label: "Window" },
      { id: "child-pillow", d: "M100 400h100v40H100z", label: "Pillow" }
    ]
  },
  {
    id: "wudu",
    title: "Making Wudu",
    arabicTitle: "الوضوء",
    dua: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ",
    paths: [
      { id: "background", d: "M0 0h500v500H0z", label: "Bathroom" },
      { id: "sink", d: "M100 300h300v50h-300z", label: "Sink" },
      { id: "tap", d: "M240 250h20v50h-20z", label: "Tap" },
      { id: "water-drop", d: "M250 310c-5 0-10 10-10 20s5 15 10 15 10-5 10-15-5-20-10-20z", label: "Water" },
      { id: "hand-left", d: "M150 330c-10 0-20 10-20 30s10 30 20 30 20-10 20-30-10-30-20-30z", label: "Hand" }
    ]
  }
];
