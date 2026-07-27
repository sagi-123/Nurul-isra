import { Link } from "@tanstack/react-router";
import { useRewards } from "@kids/lib/rewards";

export function GameShell({
  title,
  subtitle,
  gradient = "bg-gradient-primary",
  children,
}: {
  title: string;
  subtitle?: string;
  gradient?: string;
  children: React.ReactNode;
}) {
  const { rewards } = useRewards();
  return (
    <div className="min-h-screen flex flex-col px-4 pt-4 pb-8">
      <header className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="tap-bounce w-11 h-11 rounded-2xl bg-card shadow-pop grid place-items-center text-2xl"
          aria-label="Home"
        >
          🏠
        </Link>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-extrabold text-foreground leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-muted-foreground font-semibold">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 px-3 h-11 rounded-2xl bg-card shadow-pop font-extrabold text-sm">
          <span>⭐</span>
          <span>{rewards.stars}</span>
        </div>
      </header>

      <div className={`mt-4 rounded-3xl p-5 shadow-toy ${gradient} text-white flex-1 flex flex-col`}>
        {children}
      </div>
    </div>
  );
}
