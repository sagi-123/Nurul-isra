import { useState } from "react";
import { PlaylandHub } from "./Hub";
import { 
  NumbersGame, 
  MissingLetterGame, 
  LetterMatchGame, 
  ArrangeWordGame, 
  WuduGame, 
  MatchLettersGame, 
  TracingGame, 
  CountGame, 
  SpotDifferenceGame, 
  QuizGame 
} from "./AllGames";

export default function PlaylandRouter() {
  const [view, setView] = useState<string>("hub");

  const onBack = () => setView("hub");

  return (
    <div className="playland-theme">
      {view === "hub" && <PlaylandHub onSelect={setView} />}
      {view === "numbers" && <NumbersGame onBack={onBack} />}
      {view === "missing-letter" && <MissingLetterGame onBack={onBack} />}
      {view === "letter-match" && <LetterMatchGame onBack={onBack} />}
      {view === "arrange-word" && <ArrangeWordGame onBack={onBack} />}
      {view === "wudu" && <WuduGame onBack={onBack} />}
      {view === "match-letters" && <MatchLettersGame onBack={onBack} />}
      {view === "tracing" && <TracingGame onBack={onBack} />}
      {view === "count" && <CountGame onBack={onBack} />}
      {view === "spot-difference" && <SpotDifferenceGame onBack={onBack} />}
      {view === "quiz" && <QuizGame onBack={onBack} />}
    </div>
  );
}
