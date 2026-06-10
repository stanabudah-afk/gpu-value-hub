import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { USED_GPUS, checkDeal, type UsedGPU, type DealResult, type DealVerdict } from "@/data/gpus";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingDown, TrendingUp, Minus, ShoppingBag, AlertTriangle, CheckCircle2 } from "lucide-react";

function VerdictIcon({ verdict }: { verdict: DealVerdict }) {
  if (verdict === "Excellent Deal" || verdict === "Good Deal") {
    return <CheckCircle2 className="h-6 w-6 text-green-400" />;
  }
  if (verdict === "Fair Price") {
    return <Minus className="h-6 w-6 text-yellow-400" />;
  }
  return <AlertTriangle className="h-6 w-6 text-red-400" />;
}

function verdictStyle(verdict: DealVerdict) {
  if (verdict === "Excellent Deal") return "border-green-500/40 bg-green-500/10 text-green-400";
  if (verdict === "Good Deal") return "border-green-500/30 bg-green-500/8 text-green-400";
  if (verdict === "Fair Price") return "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";
  if (verdict === "Slightly Overpriced") return "border-orange-500/30 bg-orange-500/10 text-orange-400";
  return "border-red-500/40 bg-red-500/10 text-red-400";
}

function DiffIndicator({ diff, pct }: { diff: number; pct: number }) {
  const isBelow = diff < 0;
  const isNeutral = Math.abs(pct) <= 2;

  if (isNeutral) {
    return (
      <span className="inline-flex items-center gap-1 text-yellow-400 font-semibold">
        <Minus className="h-4 w-4" /> At market value
      </span>
    );
  }
  if (isBelow) {
    return (
      <span className="inline-flex items-center gap-1 text-green-400 font-semibold">
        <TrendingDown className="h-4 w-4" />
        £{Math.abs(diff)} below market ({Math.abs(pct).toFixed(1)}% under)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-red-400 font-semibold">
      <TrendingUp className="h-4 w-4" />
      £{diff} above market ({pct.toFixed(1)}% over)
    </span>
  );
}

const getBrandColor = (brand: string) => {
  if (brand === "NVIDIA") return "bg-green-600";
  if (brand === "AMD") return "bg-red-600";
  return "bg-blue-600";
};

export default function DealChecker() {
  const [selectedGPU, setSelectedGPU] = useState<UsedGPU | null>(null);
  const [priceInput, setPriceInput] = useState("");
  const [result, setResult] = useState<DealResult | null>(null);

  const handleCheck = () => {
    if (!selectedGPU || !priceInput) return;
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) return;
    setResult(checkDeal(selectedGPU, price));
  };

  const handleGPUChange = (slug: string) => {
    const gpu = USED_GPUS.find((g) => g.slug === slug) ?? null;
    setSelectedGPU(gpu);
    setResult(null);
  };

  const handleReset = () => {
    setSelectedGPU(null);
    setPriceInput("");
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col dark bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <section className="py-14 border-b border-white/5">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <ShoppingBag className="h-7 w-7 text-primary" />
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">Used GPU Deal Checker</h1>
            </div>
            <p className="text-muted-foreground">
              Found a second-hand GPU? Enter the asking price and we'll tell you whether it's a steal, fair, or a ripoff — based on real UK used market data.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="rounded-xl border border-white/5 bg-secondary/30 p-6 md:p-8 mb-8">
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider">
                    Step 1 — Select a GPU
                  </label>
                  <select
                    value={selectedGPU?.slug ?? ""}
                    onChange={(e) => handleGPUChange(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Choose a GPU...</option>
                    {USED_GPUS.map((gpu) => (
                      <option key={gpu.slug} value={gpu.slug}>
                        {gpu.name} — {gpu.vram}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedGPU && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-white/5 bg-background/50 px-4 py-3 flex items-center gap-3"
                  >
                    <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${getBrandColor(selectedGPU.brand)}`}></span>
                    <div className="flex-1 min-w-0">
                      <span className="font-bold font-mono">{selectedGPU.name}</span>
                      <span className="text-muted-foreground text-sm ml-2">{selectedGPU.vram}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-muted-foreground">Avg used UK</p>
                      <p className="font-bold text-primary">£{selectedGPU.avgUsedUK}</p>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label className="block text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider">
                    Step 2 — Enter the asking price (£)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">£</span>
                    <input
                      type="number"
                      value={priceInput}
                      onChange={(e) => {
                        setPriceInput(e.target.value);
                        setResult(null);
                      }}
                      placeholder="e.g. 185"
                      min={1}
                      className="w-full rounded-lg border border-white/10 bg-background pl-8 pr-4 py-3 text-foreground text-lg font-bold focus:outline-none focus:ring-2 focus:ring-primary [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleCheck}
                  disabled={!selectedGPU || !priceInput}
                  className="w-full rounded-lg bg-primary py-3.5 font-bold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Check This Deal
                </button>
              </div>
            </div>

            <AnimatePresence>
              {result && selectedGPU && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`rounded-xl border p-6 mb-6 ${verdictStyle(result.verdict)}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <VerdictIcon verdict={result.verdict} />
                      <span className="text-2xl font-black tracking-tight">{result.verdict}</span>
                    </div>
                    <p className="text-sm opacity-80">{result.recommendation}</p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-secondary/30 p-6">
                    <h3 className="font-bold text-lg mb-5">Breakdown</h3>

                    <div className="grid gap-4 sm:grid-cols-2 mb-6">
                      <div className="rounded-lg bg-background/50 border border-white/5 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Average Market Value</p>
                        <p className="text-2xl font-black">£{result.avgMarketValue}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">UK used market</p>
                      </div>
                      <div className="rounded-lg bg-background/50 border border-white/5 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">CEX Buyback Price</p>
                        <p className="text-2xl font-black">£{selectedGPU.cexPrice}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">CEX (typical)</p>
                      </div>
                      <div className="rounded-lg bg-background/50 border border-white/5 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Difference</p>
                        <p className="text-2xl font-black">
                          {result.difference > 0 ? "+" : ""}£{result.difference}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">vs average</p>
                      </div>
                      <div className="rounded-lg bg-background/50 border border-white/5 p-4">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Value Score</p>
                        <p className="text-2xl font-black">{result.valueScore}/100</p>
                        <p className="text-xs text-muted-foreground mt-0.5">for this GPU</p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-background/40 border border-white/5 p-4">
                      <DiffIndicator diff={result.difference} pct={result.percentageDiff} />
                    </div>

                    <button
                      onClick={handleReset}
                      className="mt-5 w-full rounded-lg border border-white/10 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors"
                    >
                      Check another GPU
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
