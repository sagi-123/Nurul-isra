import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sparkles, Heart, X, ChevronLeft, ChevronRight, Paintbrush, Image } from "lucide-react";
import { toast } from "sonner";
import { wallpaperQuotes } from "@/data/wallpaper-data";

/* ───── Photo Gallery Data ───── */
const photoWallpapers = [
  { id: 1, src: "/wallpapers/wp1.png", title: "Allah — Pink Sky" },
  { id: 2, src: "/wallpapers/wp2.png", title: "Bismillah — Night Gold" },
  { id: 3, src: "/wallpapers/wp3.png", title: "Alhamdulillah — Galaxy" },
  { id: 4, src: "/wallpapers/wp4.png", title: "Mosque — Golden Sunset" },
  { id: 5, src: "/wallpapers/wp5.png", title: "Jannah — Paradise Garden" },
];

/* ───── Canvas Theme Data ───── */
const canvasThemes = [
  { id: "midnight", label: "Midnight", colors: ["#0f0c29","#302b63","#24243e"], text: "#fff", sub: "rgba(255,255,255,0.6)" },
  { id: "ocean", label: "Ocean", colors: ["#0f2027","#203a43","#2c5364"], text: "#e0f7fa", sub: "rgba(224,247,250,0.6)" },
  { id: "sunset", label: "Sunset", colors: ["#b93b59","#d4617a","#e8916f"], text: "#fff", sub: "rgba(255,255,255,0.7)" },
  { id: "forest", label: "Forest", colors: ["#134e5e","#1a6b3e","#71b280"], text: "#e8f5e9", sub: "rgba(232,245,233,0.7)" },
  { id: "royal", label: "Royal", colors: ["#2b1055","#6a3093","#d53369"], text: "#fff", sub: "rgba(255,255,255,0.6)" },
  { id: "gold", label: "Gold", colors: ["#3c1814","#8b6914","#d4a437"], text: "#fff8e1", sub: "rgba(255,248,225,0.7)" },
  { id: "pearl", label: "Pearl", colors: ["#fdfcfb","#e2d1c3","#d5c4a1"], text: "#3e2723", sub: "rgba(62,39,35,0.5)" },
  { id: "night", label: "Night Sky", colors: ["#020111","#0a0a3e","#1a1a5e"], text: "#e8eaf6", sub: "rgba(232,234,246,0.6)" },
  { id: "emerald", label: "Emerald", colors: ["#0d3b2e","#155d47","#1a8a6a"], text: "#d1fae5", sub: "rgba(209,250,229,0.7)" },
  { id: "rose", label: "Rose", colors: ["#4a1942","#8a2a6b","#c74b8f"], text: "#fce4ec", sub: "rgba(252,228,236,0.7)" },
];

export default function WallpaperPage() {
  const [mode, setMode] = useState<"gallery" | "create">("gallery");

  return (
    <div className="px-4 pt-4 pb-24 min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex flex-col items-center justify-center pt-2 pb-4">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 mb-3 text-white shadow-lg">
          <Sparkles size={26} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Islamic Wallpapers</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse or create your own</p>
      </div>

      {/* Mode Tabs */}
      <div className="flex bg-card rounded-full p-1 shadow-sm border border-border mb-5 max-w-xs mx-auto w-full">
        <button onClick={() => setMode("gallery")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-bold transition-all ${mode === "gallery" ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md" : "text-muted-foreground"}`}>
          <Image size={14} /> Gallery
        </button>
        <button onClick={() => setMode("create")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-bold transition-all ${mode === "create" ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md" : "text-muted-foreground"}`}>
          <Paintbrush size={14} /> Create
        </button>
      </div>

      {mode === "gallery" ? <GalleryMode /> : <CreateMode />}
    </div>
  );
}

/* ════════════════════════════════════════
   GALLERY MODE — Photo wallpapers
   ════════════════════════════════════════ */
function GalleryMode() {
  const [selectedWp, setSelectedWp] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    const s = localStorage.getItem("wallpaper-favs");
    return s ? new Set(JSON.parse(s)) : new Set();
  });

  const toggleFav = (id: number) => {
    setFavorites(prev => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      localStorage.setItem("wallpaper-favs", JSON.stringify([...n]));
      return n;
    });
  };

  const handleDl = async (src: string, title: string) => {
    const r = await fetch(src); const b = await r.blob();
    const u = URL.createObjectURL(b); const a = document.createElement("a");
    a.href = u; a.download = `${title.replace(/\s+/g, "-").toLowerCase()}.png`;
    a.click(); URL.revokeObjectURL(u); toast.success("Downloaded!");
  };

  const openWp = selectedWp !== null ? photoWallpapers.find(w => w.id === selectedWp) : null;
  const navigateWp = (dir: number) => {
    if (selectedWp === null) return;
    const idx = photoWallpapers.findIndex(w => w.id === selectedWp);
    setSelectedWp(photoWallpapers[(idx + dir + photoWallpapers.length) % photoWallpapers.length].id);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {photoWallpapers.map((wp, idx) => (
          <motion.div key={wp.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }} className="relative group cursor-pointer" onClick={() => setSelectedWp(wp.id)}>
            <div className="aspect-[9/16] rounded-2xl overflow-hidden shadow-lg border border-border/30">
              <img src={wp.src} alt={wp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <p className="text-white text-xs font-medium truncate">{wp.title}</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); toggleFav(wp.id); }}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center active:scale-90">
              <Heart size={14} className={favorites.has(wp.id) ? "text-red-400 fill-red-400" : "text-white/70"} />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {openWp && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center" onClick={() => setSelectedWp(null)}>
            <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center z-10"
              onClick={() => setSelectedWp(null)}><X size={20} className="text-white" /></button>
            <button onClick={(e) => { e.stopPropagation(); navigateWp(-1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center z-10">
              <ChevronLeft size={20} className="text-white" /></button>
            <button onClick={(e) => { e.stopPropagation(); navigateWp(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center z-10">
              <ChevronRight size={20} className="text-white" /></button>
            <motion.img key={openWp.id} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              src={openWp.src} alt={openWp.title} className="max-h-[75vh] max-w-[90vw] rounded-3xl shadow-2xl object-contain" onClick={(e) => e.stopPropagation()} />
            <div className="mt-6 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => toggleFav(openWp.id)}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-md text-white font-medium active:scale-95 transition-all">
                <Heart size={18} className={favorites.has(openWp.id) ? "text-red-400 fill-red-400" : ""} />
                {favorites.has(openWp.id) ? "Saved" : "Save"}
              </button>
              <button onClick={() => handleDl(openWp.src, openWp.title)}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-lg active:scale-95 transition-all">
                <Download size={18} /> Download
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ════════════════════════════════════════
   CREATE MODE — Quran verse wallpaper maker
   ════════════════════════════════════════ */
function CreateMode() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [themeIndex, setThemeIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const quote = wallpaperQuotes[quoteIndex];
  const theme = canvasThemes[themeIndex];
  const bg = `linear-gradient(135deg, ${theme.colors.join(",")})`;

  const next = () => setQuoteIndex((quoteIndex + 1) % wallpaperQuotes.length);
  const prev = () => setQuoteIndex((quoteIndex - 1 + wallpaperQuotes.length) % wallpaperQuotes.length);

  const randomize = () => {
    setThemeIndex(Math.floor(Math.random() * canvasThemes.length));
    setQuoteIndex(Math.floor(Math.random() * wallpaperQuotes.length));
  };

  const download = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;

    // Background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    theme.colors.forEach((c, i) => grad.addColorStop(i / (theme.colors.length - 1), c));
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Diamond pattern
    ctx.strokeStyle = "rgba(255,255,255,0.03)"; ctx.lineWidth = 1.5;
    for (let x = -60; x < W + 60; x += 120)
      for (let y = -60; y < H + 60; y += 120) {
        ctx.beginPath(); ctx.moveTo(x, y - 60); ctx.lineTo(x + 60, y);
        ctx.lineTo(x, y + 60); ctx.lineTo(x - 60, y); ctx.closePath(); ctx.stroke();
      }

    // Double border frame
    const p = 80;
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 2;
    roundRect(ctx, p, p, W - p * 2, H - p * 2, 40);
    ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
    roundRect(ctx, p + 15, p + 15, W - (p + 15) * 2, H - (p + 15) * 2, 30);

    // Corner ornaments
    ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.lineWidth = 2;
    [[p+20,p+20],[W-p-20,p+20],[p+20,H-p-20],[W-p-20,H-p-20]].forEach(([cx,cy]) => {
      ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.stroke();
    });

    // Star at top
    drawStar(ctx, W / 2, p + 70, 20, 8, "rgba(255,255,255,0.2)");

    // Arabic text
    ctx.textAlign = "center"; ctx.fillStyle = theme.text;
    ctx.font = "bold 72px 'Amiri', serif";
    const aLines = wrap(ctx, quote.arabic, W - 240);
    const aY = H * 0.32;
    aLines.forEach((l, i) => ctx.fillText(l, W / 2, aY + i * 100));

    // Separator
    const sepY = aY + aLines.length * 100 + 30;
    ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - 120, sepY); ctx.lineTo(W / 2 + 120, sepY); ctx.stroke();
    drawStar(ctx, W / 2, sepY, 6, 6, "rgba(255,255,255,0.15)");

    // English
    ctx.font = "italic 40px 'Inter', sans-serif"; ctx.fillStyle = theme.text;
    const eLines = wrap(ctx, `"${quote.text}"`, W - 240);
    const eY = sepY + 60;
    eLines.forEach((l, i) => ctx.fillText(l, W / 2, eY + i * 58));

    // Ref
    ctx.font = "500 30px 'Inter', sans-serif"; ctx.fillStyle = theme.sub;
    ctx.fillText(`— ${quote.ref}`, W / 2, eY + eLines.length * 58 + 50);

    // Brand
    ctx.font = "400 22px 'Inter', sans-serif"; ctx.fillStyle = theme.sub;
    ctx.fillText("✦ Nurul Isra ✦", W / 2, H - 100);

    const link = document.createElement("a");
    link.download = `quran-wallpaper-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png"); link.click();
    toast.success("Wallpaper created & downloaded!");
  }, [quote, theme]);

  return (
    <>
      {/* Preview */}
      <div className="relative mx-auto mb-4">
        <div className="absolute -inset-3 rounded-[2rem] opacity-30 blur-xl" style={{ background: bg }} />
        <AnimatePresence mode="wait">
          <motion.div key={`${quoteIndex}-${themeIndex}`}
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-[220px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <div className="absolute inset-0" style={{ background: bg }} />
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M20 0L40 20L20 40L0 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
            <div className="absolute inset-3 rounded-2xl border border-white/10" />
            <div className="absolute inset-4 rounded-xl border border-white/5" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-5 text-center">
              <span className="text-white/20 text-xs mb-2">✦</span>
              <p className="font-arabic text-sm font-bold mb-2 leading-relaxed" style={{ color: theme.text }}>{quote.arabic}</p>
              <div className="flex items-center gap-2 mb-2 w-full"><div className="flex-1 h-px bg-white/15" /><span className="text-white/20 text-[7px]">✦</span><div className="flex-1 h-px bg-white/15" /></div>
              <p className="text-[9px] italic mb-1 leading-relaxed" style={{ color: theme.text }}>"{quote.text}"</p>
              <p className="text-[7px] font-medium" style={{ color: theme.sub }}>— {quote.ref}</p>
              <span className="text-white/20 text-xs mt-2">✦</span>
            </div>
          </motion.div>
        </AnimatePresence>
        <button onClick={prev} className="absolute left-[-36px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-border shadow flex items-center justify-center active:scale-90"><ChevronLeft size={14} /></button>
        <button onClick={next} className="absolute right-[-36px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-card border border-border shadow flex items-center justify-center active:scale-90"><ChevronRight size={14} /></button>
      </div>

      <p className="text-center text-xs text-muted-foreground mb-4">{quoteIndex + 1} of {wallpaperQuotes.length} — {quote.category === "quran" ? "Quran" : "Hadith"}</p>

      {/* Themes */}
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1 mb-2 block">Style</span>
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {canvasThemes.map((t, i) => (
            <button key={t.id} onClick={() => setThemeIndex(i)}
              className={`shrink-0 w-10 h-10 rounded-xl border-2 transition-all active:scale-90 ${i === themeIndex ? "border-primary scale-110 shadow-lg ring-2 ring-primary/30" : "border-transparent"}`}
              style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[t.colors.length-1]})` }} />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 max-w-sm mx-auto w-full">
        <button onClick={randomize} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-border bg-card font-medium active:scale-95 transition-all">
          <Sparkles size={14} /> Surprise
        </button>
        <button onClick={download} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-lg active:scale-95 transition-all">
          <Download size={14} /> Download HD
        </button>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </>
  );
}

/* ───── Helpers ───── */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const w = text.split(" "); const l: string[] = []; let c = w[0];
  for (let i = 1; i < w.length; i++) { const t = c + " " + w[i]; if (ctx.measureText(t).width > max) { l.push(c); c = w[i]; } else c = t; }
  l.push(c); return l;
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h); ctx.lineTo(x+r,y+h);
  ctx.quadraticCurveTo(x,y+h,x,y+h-r); ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath(); ctx.stroke();
}
function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, pts: number, col: string) {
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < pts * 2; i++) { const rad = i % 2 === 0 ? r : r / 2; const a = (Math.PI * i) / pts - Math.PI / 2;
    i === 0 ? ctx.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad) : ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  } ctx.closePath(); ctx.fill();
}
