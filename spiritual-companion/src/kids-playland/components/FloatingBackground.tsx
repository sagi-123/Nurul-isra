export function FloatingBackground() {
  const items = [
    { emoji: "☁️", top: "8%", left: "5%", size: "text-5xl", delay: "0s", r: "-6deg" },
    { emoji: "☁️", top: "20%", right: "8%", size: "text-4xl", delay: "1s", r: "4deg" },
    { emoji: "🎈", top: "35%", left: "8%", size: "text-4xl", delay: "0.4s", r: "-8deg" },
    { emoji: "⭐", top: "12%", right: "20%", size: "text-3xl", delay: "0.8s", r: "10deg" },
    { emoji: "🌟", top: "60%", left: "4%", size: "text-3xl", delay: "1.2s", r: "0deg" },
    { emoji: "🎈", top: "70%", right: "6%", size: "text-5xl", delay: "0.2s", r: "6deg" },
    { emoji: "✨", top: "45%", right: "14%", size: "text-2xl", delay: "0.6s", r: "0deg" },
    { emoji: "🪁", top: "85%", left: "20%", size: "text-4xl", delay: "1.4s", r: "-12deg" },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      <div className="absolute inset-0 bg-gradient-sky" />
      {items.map((it, i) => (
        <div
          key={i}
          className={`absolute ${it.size} animate-float opacity-90`}
          style={{
            top: it.top,
            left: it.left,
            right: it.right,
            animationDelay: it.delay,
            ["--r" as string]: it.r,
          } as React.CSSProperties}
        >
          {it.emoji}
        </div>
      ))}
    </div>
  );
}
