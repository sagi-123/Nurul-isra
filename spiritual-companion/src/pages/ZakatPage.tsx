import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Coins, Landmark, Banknote, Globe } from "lucide-react";

const currencies = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "INR", symbol: "₹", label: "Indian Rupee" },
  { code: "PKR", symbol: "₨", label: "Pakistani Rupee" },
  { code: "AED", symbol: "د.إ", label: "UAE Dirham" },
  { code: "SAR", symbol: "﷼", label: "Saudi Riyal" },
  { code: "IDR", symbol: "Rp", label: "Indonesian Rupiah" },
  { code: "MYR", symbol: "RM", label: "Malaysian Ringgit" },
  { code: "BDT", symbol: "৳", label: "Bangladeshi Taka" },
  { code: "TRY", symbol: "₺", label: "Turkish Lira" },
];

export default function ZakatPage() {
  const [currency, setCurrency] = useState(currencies[0]);
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [silver, setSilver] = useState("");
  const [investments, setInvestments] = useState("");

  const calculateTotal = () => {
    const c = parseFloat(cash) || 0;
    const g = parseFloat(gold) || 0;
    const s = parseFloat(silver) || 0;
    const i = parseFloat(investments) || 0;
    return c + g + s + i;
  };

  const totalAssets = calculateTotal();
  const zakatOwed = totalAssets * 0.025; // 2.5%

  // Nisab value placeholder (In a real app, you'd fetch live rates per currency)
  // For demonstration, we use a generic value. You can change this dynamically based on currency if needed.
  const nisabGold = 5000; 

  const isEligible = totalAssets >= nisabGold;

  return (
    <div className="px-4 pt-4 pb-20 space-y-6 animate-fade-in bg-background min-h-screen flex flex-col">
      <div className="flex flex-col items-center justify-center pt-2 pb-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3 text-primary">
          <Calculator size={24} />
        </div>
        <h1 className="font-arabic text-2xl font-bold text-foreground">Zakat Calculator</h1>
        <p className="text-sm text-muted-foreground mt-1 text-center max-w-[250px]">
          "And establish prayer and give Zakat..." (Quran 2:43)
        </p>
      </div>

      <div className="flex-1 max-w-sm w-full mx-auto space-y-6">
        {/* Currency Selector */}
        <div className="bg-card p-4 rounded-3xl border border-border shadow-sm flex items-center justify-between">
          <label className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Globe size={16} className="text-primary" /> Select Currency
          </label>
          <select
            value={currency.code}
            onChange={(e) => setCurrency(currencies.find(c => c.code === e.target.value) || currencies[0])}
            className="bg-background border border-border rounded-xl px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {currencies.map(c => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
            ))}
          </select>
        </div>

        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card p-5 rounded-3xl border border-border shadow-sm space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-2">
              <Banknote size={14} className="text-emerald-500" /> Cash & Bank Balance
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">{currency.symbol}</span>
              <input
                type="number"
                min="0"
                value={cash}
                onChange={(e) => setCash(e.target.value)}
                placeholder="0.00"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-2">
              <Coins size={14} className="text-amber-500" /> Gold Value
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">{currency.symbol}</span>
              <input
                type="number"
                min="0"
                value={gold}
                onChange={(e) => setGold(e.target.value)}
                placeholder="0.00"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-2">
              <Coins size={14} className="text-slate-400" /> Silver Value
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">{currency.symbol}</span>
              <input
                type="number"
                min="0"
                value={silver}
                onChange={(e) => setSilver(e.target.value)}
                placeholder="0.00"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-2">
              <Landmark size={14} className="text-blue-500" /> Investments & Shares
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">{currency.symbol}</span>
              <input
                type="number"
                min="0"
                value={investments}
                onChange={(e) => setInvestments(e.target.value)}
                placeholder="0.00"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
              />
            </div>
          </div>
        </motion.div>

        {/* Results Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-6 rounded-3xl shadow-lg border relative overflow-hidden transition-colors duration-500 ${
            isEligible 
              ? "bg-primary text-primary-foreground border-primary/20" 
              : "bg-card border-border"
          }`}
        >
          {isEligible && (
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          )}

          <div className="relative z-10 flex flex-col items-center text-center">
            <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isEligible ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
              Total Zakat Owed (2.5%)
            </p>
            <h2 className={`text-4xl font-bold tracking-tight mb-6 ${isEligible ? "text-white drop-shadow-md" : "text-foreground"}`}>
              {currency.symbol}{zakatOwed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>

            <div className="w-full flex justify-between items-center pt-4 border-t border-current/20">
              <div className="text-left">
                <p className={`text-[10px] uppercase tracking-wider ${isEligible ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}>Total Assets</p>
                <p className={`font-medium ${isEligible ? "text-white" : "text-foreground"}`}>
                  {currency.symbol}{totalAssets.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="text-right">
                <p className={`text-[10px] uppercase tracking-wider ${isEligible ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}>Nisab Status</p>
                <p className={`text-xs font-bold ${isEligible ? "text-emerald-300" : "text-red-400"}`}>
                  {isEligible ? "Eligible" : "Below Nisab"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
        
        {!isEligible && totalAssets > 0 && (
          <p className="text-xs text-center text-muted-foreground px-4 pb-4">
            Your total assets are currently below the estimated Nisab threshold. You are not required to pay Zakat at this time. (Note: Always verify actual Nisab rates locally).
          </p>
        )}
      </div>
    </div>
  );
}
