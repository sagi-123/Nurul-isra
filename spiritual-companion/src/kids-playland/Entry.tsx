import React, { useState, useEffect } from "react";
import { Route as HubRoute } from "./routes/index";
import { Route as NumbersRoute } from "./routes/games.numbers";
import { Route as MissingLetterRoute } from "./routes/games.missing-letter";
import { Route as LetterMatchRoute } from "./routes/games.letter-match";
import { Route as ArrangeWordRoute } from "./routes/games.arrange-word";
import { Route as WuduRoute } from "./routes/games.wudu";
import { Route as MatchLettersRoute } from "./routes/games.match-letters";
import { Route as TracingRoute } from "./routes/games.tracing";
import { Route as CountRoute } from "./routes/games.count";
import { Route as SpotDifferenceRoute } from "./routes/games.spot-difference";
import { Route as QuizRoute } from "./routes/games.quiz";
import { Route as SoundMatchRoute } from "./routes/games.sound-match";
import { Route as ShapeShifterRoute } from "./routes/games.shape-shifter";
import { Route as StickerAlbumRoute } from "./routes/sticker-album";

const ROUTE_MAP: Record<string, any> = {
  "/": HubRoute,
  "/games/numbers": NumbersRoute,
  "/games/missing-letter": MissingLetterRoute,
  "/games/letter-match": LetterMatchRoute,
  "/games/arrange-word": ArrangeWordRoute,
  "/games/wudu": WuduRoute,
  "/games/match-letters": MatchLettersRoute,
  "/games/tracing": TracingRoute,
  "/games/count": CountRoute,
  "/games/spot-difference": SpotDifferenceRoute,
  "/games/quiz": QuizRoute,
  "/games/sound-match": SoundMatchRoute,
  "/games/shape-shifter": ShapeShifterRoute,
  "/sticker-album": StickerAlbumRoute,
};

export default function PlaylandEntry() {
  const [currentPath, setCurrentPath] = useState("/");

  useEffect(() => {
    const handleNav = (e: any) => {
      const path = e.detail;
      if (ROUTE_MAP[path]) {
        setCurrentPath(path);
      } else {
        // Fallback for relative paths or missing ones
        setCurrentPath("/");
      }
    };
    window.addEventListener("playland-nav", handleNav);
    return () => window.removeEventListener("playland-nav", handleNav);
  }, []);

  const routeConfig = ROUTE_MAP[currentPath];
  const Component = routeConfig.component;

  return (
    <div className="playland-theme w-full h-full overflow-auto">
      <Component />
    </div>
  );
}
