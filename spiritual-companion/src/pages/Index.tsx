import { useState, lazy, Suspense } from "react";
import BottomNav from "@/components/BottomNav";
import { useTheme } from "@/hooks/use-theme";

const HomePage = lazy(() => import("./HomePage"));
const PrayerPage = lazy(() => import("./PrayerPage"));
const QiblaPage = lazy(() => import("./QiblaPage"));
const TasbeehPage = lazy(() => import("./TasbeehPage"));
const DuasPage = lazy(() => import("./DuasPage"));
const CalendarPage = lazy(() => import("./CalendarPage"));
const RemindersPage = lazy(() => import("./RemindersPage"));
const SettingsPage = lazy(() => import("./SettingsPage"));
const StoriesPage = lazy(() => import("./StoriesPage"));
const NamesPage = lazy(() => import("./NamesPage"));
const HadithPage = lazy(() => import("./HadithPage"));
const QuranTrackerPage = lazy(() => import("./QuranTrackerPage"));
const QuizPage = lazy(() => import("./QuizPage"));
const ZakatPage = lazy(() => import("./ZakatPage"));
const JournalPage = lazy(() => import("./JournalPage"));
const KidsZonePage = lazy(() => import("./KidsZonePage"));
const DiaryPage = lazy(() => import("./DiaryPage"));
const WallpaperPage = lazy(() => import("./WallpaperPage"));
const HajjGuidePage = lazy(() => import("./HajjGuidePage"));
const GamesPage = lazy(() => import("./GamesPage"));
const RamadanPlannerPage = lazy(() => import("./RamadanPlannerPage"));
const MissingLetterActivity = lazy(() => import("./activitypage.tsx/act"));
const SoundCheckActivity = lazy(() => import("./activitypage.tsx/audio"));
const MatchActivity = lazy(() => import("./activitypage.tsx/match"));

const pages: Record<string, React.LazyExoticComponent<React.ComponentType<{ onNavigate?: (tab: string) => void }>>> = {
  home: HomePage,
  prayer: PrayerPage,
  qibla: QiblaPage,
  tasbeeh: TasbeehPage,
  duas: DuasPage,
  calendar: CalendarPage,
  reminders: RemindersPage,
  settings: SettingsPage,
  stories: StoriesPage,
  names: NamesPage,
  hadith: HadithPage,
  quran: QuranTrackerPage,
  quiz: QuizPage,
  zakat: ZakatPage,
  journal: JournalPage,
  kids: KidsZonePage,
  diary: DiaryPage,
  wallpaper: WallpaperPage,
  ramadan: RamadanPlannerPage,
  games: GamesPage,
  hajj: HajjGuidePage,
  "activity-missing": MissingLetterActivity,
  "activity-sound": SoundCheckActivity,
  "activity-match": MatchActivity,
};

const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  useTheme(); // Initialize theme

  const Page = pages[activeTab] || HomePage;

  return (
    <div className="h-screen bg-background max-w-lg mx-auto relative flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto pb-20">
        <Suspense fallback={<PageLoader />}>
          <Page onNavigate={setActiveTab} />
        </Suspense>
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
