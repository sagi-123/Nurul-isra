import { cn } from "@kids/lib/utils";

type Mood = "happy" | "cheer" | "guide" | "sad";

export function Mascot({ mood = "happy", message, className }: { mood?: Mood; message?: string; className?: string }) {
  const face =
    mood === "cheer" ? "🤩" : mood === "guide" ? "😊" : mood === "sad" ? "😟" : "😄";

  return (
    <div className={cn("flex items-end gap-3", className)}>
      <div className="relative animate-float-soft">
        {/* Body */}
        <div className="relative w-20 h-20 rounded-full bg-gradient-primary shadow-toy grid place-items-center text-4xl">
          <span className="drop-shadow">{face}</span>
          {/* Ears */}
          <div className="absolute -top-3 -left-2 w-7 h-7 rounded-full bg-[oklch(0.78_0.2_340)] rotate-12 shadow-pop" />
          <div className="absolute -top-3 -right-2 w-7 h-7 rounded-full bg-[oklch(0.78_0.2_340)] -rotate-12 shadow-pop" />
          {/* Cheeks */}
          <div className="absolute bottom-3 left-2 w-3 h-2 rounded-full bg-[oklch(0.85_0.18_25_/_0.7)]" />
          <div className="absolute bottom-3 right-2 w-3 h-2 rounded-full bg-[oklch(0.85_0.18_25_/_0.7)]" />
        </div>
        {mood === "cheer" && (
          <span className="absolute -top-3 -right-3 text-xl animate-sparkle">✨</span>
        )}
      </div>
      {message && (
        <div className="relative max-w-[60%] rounded-3xl rounded-bl-sm bg-card text-card-foreground px-4 py-2 shadow-pop text-sm font-semibold">
          {message}
        </div>
      )}
    </div>
  );
}
