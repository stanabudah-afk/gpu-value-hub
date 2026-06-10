import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ALL_GPUS, type GPU } from "@/data/gpus";
import { getBrandDot, getVerdictBadge } from "@/lib/hardware-utils";
import { useCurrency } from "@/contexts/CurrencyContext";
import { BASE_MSRP, BASE_MARKET, type CurrencyCode } from "@/lib/currency";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  TrendingUp,
  PiggyBank,
  ArrowRight,
  Cpu,
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseVramGB(vram: string): number {
  const m = vram.match(/^(\d+)GB/);
  return m ? parseInt(m[1], 10) : 0;
}

// ─── Row definitions ──────────────────────────────────────────────────────────

/** Converts an amount from its base currency into the active display currency. */
type PriceFormatter = (amount: number, base: CurrencyCode) => string;

interface RowDef {
  label: string;
  format: (g: GPU, fmt: PriceFormatter) => string;
  numeric: (g: GPU) => number;
  higherIsBetter: boolean;
  section: "price" | "specs" | "performance";
}

const ROW_DEFS: RowDef[] = [
  { label: "Avg Used UK",     format: (g, f) => f(g.avgUsedUK, BASE_MARKET), numeric: (g) => g.avgUsedUK,    higherIsBetter: false, section: "price" },
  { label: "CEX Price",       format: (g, f) => f(g.cexPrice, BASE_MARKET),  numeric: (g) => g.cexPrice,     higherIsBetter: false, section: "price" },
  { label: "MSRP at Launch",  format: (g, f) => f(g.msrp, BASE_MSRP),        numeric: (g) => g.msrp,         higherIsBetter: false, section: "price" },
  { label: "VRAM",            format: (g) => g.vram,                 numeric: (g) => parseVramGB(g.vram),  higherIsBetter: true,  section: "specs" },
  { label: "Release Year",    format: (g) => String(g.releaseYear),  numeric: (g) => g.releaseYear,        higherIsBetter: true,  section: "specs" },
  { label: "Power Draw",      format: (g) => `${g.tdpWatts}W`,      numeric: (g) => g.tdpWatts,           higherIsBetter: false, section: "specs" },
  { label: "Rec. PSU",        format: (g) => `${g.recommendedPSU}W`,numeric: (g) => g.recommendedPSU,    higherIsBetter: false, section: "specs" },
  { label: "1080p Score",     format: (g) => `${g.score1080p}/100`,  numeric: (g) => g.score1080p,         higherIsBetter: true,  section: "performance" },
  { label: "1440p Score",     format: (g) => `${g.score1440p}/100`,  numeric: (g) => g.score1440p,         higherIsBetter: true,  section: "performance" },
  { label: "4K Score",        format: (g) => `${g.score4K}/100`,     numeric: (g) => g.score4K,            higherIsBetter: true,  section: "performance" },
  { label: "Value Score",     format: (g) => `${g.valueScore}/100`,  numeric: (g) => g.valueScore,         higherIsBetter: true,  section: "performance" },
];

type Side = "a" | "b" | "tie";

function rowWinner(row: RowDef, a: GPU, b: GPU): Side {
  const va = row.numeric(a);
  const vb = row.numeric(b);
  if (va === vb) return "tie";
  return (row.higherIsBetter ? va > vb : va < vb) ? "a" : "b";
}

// GPU list sorted: brand alpha, then newest first
const SORTED_GPUS = [...ALL_GPUS].sort((a, b) => {
  if (a.brand !== b.brand) return a.brand.localeCompare(b.brand);
  if (a.releaseYear !== b.releaseYear) return b.releaseYear - a.releaseYear;
  return a.name.localeCompare(b.name);
});

// ─── GPU Selector ─────────────────────────────────────────────────────────────

function GPUSelector({
  label,
  value,
  onChange,
  excludeSlug,
}: {
  label: string;
  value: GPU | null;
  onChange: (gpu: GPU | null) => void;
  excludeSlug?: string;
}) {
  const { format } = useCurrency();
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <select
        value={value?.slug ?? ""}
        onChange={(e) => {
          const gpu = ALL_GPUS.find((g) => g.slug === e.target.value) ?? null;
          onChange(gpu);
        }}
        className="w-full rounded-lg border border-white/10 bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors text-sm"
      >
        <option value="">Choose a GPU...</option>
        {(["AMD", "Intel", "NVIDIA"] as const).map((brand) => {
          const gpus = SORTED_GPUS.filter(
            (g) => g.brand === brand && g.slug !== excludeSlug,
          );
          if (gpus.length === 0) return null;
          return (
            <optgroup key={brand} label={brand}>
              {gpus.map((g) => (
                <option key={g.slug} value={g.slug}>
                  {g.name} ({g.releaseYear}) — {g.vram}
                </option>
              ))}
            </optgroup>
          );
        })}
      </select>

      <AnimatePresence mode="wait">
        {value ? (
          <motion.div
            key={value.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg border border-white/10 bg-secondary/40 p-4"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`h-2 w-2 rounded-full shrink-0 ${getBrandDot(value.brand)}`} />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {value.brand}
              </span>
            </div>
            <p className="font-black font-mono text-lg leading-tight mb-2 break-words">
              {value.name}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-xs font-bold border rounded px-2 py-0.5 ${getVerdictBadge(value.verdict)}`}
              >
                {value.verdict}
              </span>
              <span className="text-xs text-muted-foreground">{value.vram}</span>
              {value.releaseYear < 2025 && (
                <span className="text-xs text-muted-foreground">Avg UK: {format(value.avgUsedUK, BASE_MARKET)}</span>
              )}
            </div>
          </motion.div>
        ) : (
          <div key="empty" className="h-[104px] rounded-lg border border-dashed border-white/10 flex items-center justify-center">
            <span className="text-xs text-muted-foreground/40">No GPU selected</span>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Compare Row ──────────────────────────────────────────────────────────────

function CompareRow({
  row,
  gpuA,
  gpuB,
  fmt,
}: {
  row: RowDef;
  gpuA: GPU;
  gpuB: GPU;
  fmt: PriceFormatter;
}) {
  const winner = rowWinner(row, gpuA, gpuB);

  const cellClass = (side: "a" | "b") => {
    if (winner === "tie") return "text-foreground font-semibold tabular-nums";
    if (winner === side) return "text-primary font-bold tabular-nums";
    return "text-muted-foreground font-medium tabular-nums";
  };

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 sm:gap-x-4 py-3 border-b border-white/5 last:border-0">
      {/* Side A — right-aligned */}
      <div className="flex items-center justify-end gap-1.5">
        <Trophy
          className={`h-3 w-3 shrink-0 transition-colors ${
            winner === "a" ? "text-primary" : "text-transparent"
          }`}
        />
        <span className={`text-sm ${cellClass("a")}`}>{row.format(gpuA, fmt)}</span>
      </div>

      {/* Label — centre */}
      <div className="flex flex-col items-center px-1 sm:px-3 min-w-[80px] sm:min-w-[120px]">
        <span className="text-[10px] sm:text-xs text-muted-foreground/60 font-medium text-center leading-tight whitespace-nowrap">
          {row.label}
        </span>
        {winner === "tie" && (
          <span className="text-[9px] text-muted-foreground/30 mt-0.5">TIE</span>
        )}
      </div>

      {/* Side B — left-aligned */}
      <div className="flex items-center gap-1.5">
        <span className={`text-sm ${cellClass("b")}`}>{row.format(gpuB, fmt)}</span>
        <Trophy
          className={`h-3 w-3 shrink-0 transition-colors ${
            winner === "b" ? "text-primary" : "text-transparent"
          }`}
        />
      </div>
    </div>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 pt-4 pb-1 first:pt-0">
      {children}
    </p>
  );
}

// ─── Overall verdicts ─────────────────────────────────────────────────────────

function overallText(
  gpuA: GPU,
  gpuB: GPU,
  valuePick: Side,
  perfPick: Side,
): string {
  if (valuePick === "tie" && perfPick === "tie") {
    return `${gpuA.name} and ${gpuB.name} are extremely close on every metric. Check live prices on eBay UK, Facebook Marketplace, and CEX — whichever you can source cheaper is the smarter buy.`;
  }
  if (valuePick !== "tie" && perfPick !== "tie" && valuePick === perfPick) {
    const winner = valuePick === "a" ? gpuA : gpuB;
    const other = valuePick === "a" ? gpuB : gpuA;
    return `The ${winner.name} is the clear winner — it's faster and offers better value for money at UK used prices. We'd recommend it over the ${other.name} unless you find a significantly cheaper deal on the ${other.name}.`;
  }
  if (valuePick !== "tie" && perfPick !== "tie" && valuePick !== perfPick) {
    const valueWinner = valuePick === "a" ? gpuA : gpuB;
    const perfWinner = perfPick === "a" ? gpuA : gpuB;
    return `It's a split. The ${perfWinner.name} is faster outright, but the ${valueWinner.name} offers better value for money. Budget-conscious? Go with the ${valueWinner.name}. Want every frame you can get? Pick the ${perfWinner.name}.`;
  }
  if (valuePick !== "tie" && perfPick === "tie") {
    const winner = valuePick === "a" ? gpuA : gpuB;
    const other = valuePick === "a" ? gpuB : gpuA;
    return `Both GPUs perform about the same in-game, but the ${winner.name} offers better value for money. Unless you get a great deal on the ${other.name}, the ${winner.name} is the smarter pick.`;
  }
  if (perfPick !== "tie" && valuePick === "tie") {
    const winner = perfPick === "a" ? gpuA : gpuB;
    return `Both are similarly priced on the UK used market, but the ${winner.name} is meaningfully faster. At similar prices, the extra performance makes it the better buy.`;
  }
  return `Check live prices on eBay UK and CEX for the best deal between the ${gpuA.name} and ${gpuB.name}.`;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ComparePage() {
  const searchString = useSearch();
  const { format } = useCurrency();

  const [gpuA, setGpuA] = useState<GPU | null>(null);
  const [gpuB, setGpuB] = useState<GPU | null>(null);

  // Initialise from URL params
  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const slugA = params.get("a");
    const slugB = params.get("b");
    if (slugA) {
      const g = ALL_GPUS.find((g) => g.slug === slugA);
      if (g) setGpuA(g);
    }
    if (slugB) {
      const g = ALL_GPUS.find((g) => g.slug === slugB);
      if (g) setGpuB(g);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync URL params on change (no page navigation)
  useEffect(() => {
    const params = new URLSearchParams();
    if (gpuA) params.set("a", gpuA.slug);
    if (gpuB) params.set("b", gpuB.slug);
    const qs = params.toString();
    const newUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState({}, "", newUrl);
  }, [gpuA, gpuB]);

  const both = gpuA !== null && gpuB !== null;

  // Win counts
  const wins: Record<Side, number> = { a: 0, b: 0, tie: 0 };
  if (both) {
    for (const row of ROW_DEFS) {
      wins[rowWinner(row, gpuA!, gpuB!)]++;
    }
  }

  // Value pick: higher valueScore; tiebreak lower avgUsedUK
  let valuePick: Side = "tie";
  if (both) {
    if (gpuA!.valueScore !== gpuB!.valueScore) {
      valuePick = gpuA!.valueScore > gpuB!.valueScore ? "a" : "b";
    } else if (gpuA!.avgUsedUK !== gpuB!.avgUsedUK) {
      valuePick = gpuA!.avgUsedUK < gpuB!.avgUsedUK ? "a" : "b";
    }
  }

  // Perf pick: average of three resolution scores
  let perfPick: Side = "tie";
  if (both) {
    const pA = (gpuA!.score1080p + gpuA!.score1440p + gpuA!.score4K) / 3;
    const pB = (gpuB!.score1080p + gpuB!.score1440p + gpuB!.score4K) / 3;
    if (Math.abs(pA - pB) >= 1) {
      perfPick = pA > pB ? "a" : "b";
    }
  }

  const SECTIONS: { title: string; key: RowDef["section"] }[] = [
    { title: "Pricing",        key: "price" },
    { title: "Specifications", key: "specs" },
    { title: "Performance",    key: "performance" },
  ];

  const winnerOf = (pick: Side): GPU | null => {
    if (!both) return null;
    if (pick === "a") return gpuA;
    if (pick === "b") return gpuB;
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col dark bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-4xl">

          {/* ── Page header ── */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
              GPU <span className="text-primary">Compare</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Select any two GPUs from our database for a full side-by-side
              breakdown with UK used market data.
            </p>
          </div>

          {/* ── GPU selectors ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <GPUSelector
              label="GPU A"
              value={gpuA}
              onChange={setGpuA}
              excludeSlug={gpuB?.slug}
            />
            <GPUSelector
              label="GPU B"
              value={gpuB}
              onChange={setGpuB}
              excludeSlug={gpuA?.slug}
            />
          </div>

          {/* ── Empty state ── */}
          {!both && (
            <div className="rounded-xl border border-dashed border-white/10 bg-secondary/10 p-10 sm:p-14 text-center">
              <Cpu className="h-10 w-10 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground/50 font-medium text-sm">
                {gpuA ?? gpuB
                  ? "Now select a second GPU to start comparing."
                  : "Select two GPUs above to see a full comparison."}
              </p>
            </div>
          )}

          {/* ── Comparison ── */}
          <AnimatePresence>
            {both && (
              <motion.div
                key="comparison"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Win count banner */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 mb-6 rounded-xl border border-white/10 bg-secondary/30 p-4 sm:p-5">
                  <div className="text-right min-w-0">
                    <p className="font-black font-mono text-base sm:text-xl leading-tight text-primary truncate">
                      {gpuA!.name}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {wins.a}&nbsp;of&nbsp;{ROW_DEFS.length} wins
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-1 px-2 sm:px-4">
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground/50 bg-secondary/60 px-3 py-1 rounded-full whitespace-nowrap">
                      VS
                    </span>
                    {wins.tie > 0 && (
                      <span className="text-[10px] text-muted-foreground/30 whitespace-nowrap">
                        {wins.tie} tied
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="font-black font-mono text-base sm:text-xl leading-tight text-primary truncate">
                      {gpuB!.name}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {wins.b}&nbsp;of&nbsp;{ROW_DEFS.length} wins
                    </p>
                  </div>
                </div>

                {/* Comparison table */}
                <div className="rounded-xl border border-white/5 bg-secondary/30 px-4 sm:px-6 py-2 mb-6">
                  {SECTIONS.map((section) => (
                    <div key={section.key}>
                      <SectionHeader>{section.title}</SectionHeader>
                      {ROW_DEFS.filter((r) => r.section === section.key).map((row) => (
                        <CompareRow
                          key={row.label}
                          row={row}
                          gpuA={gpuA!}
                          gpuB={gpuB!}
                          fmt={format}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Verdict cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {/* Value verdict */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <PiggyBank className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">
                        Best Value for Money
                      </span>
                    </div>
                    {valuePick === "tie" ? (
                      <>
                        <p className="font-black font-mono text-lg mb-1">Too close to call</p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          Both score equally on our value index. Compare live prices on
                          eBay UK and CEX — whichever is cheaper on the day is the better
                          deal.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-black font-mono text-xl mb-1 break-words">
                          {winnerOf(valuePick)!.name}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          Value score {winnerOf(valuePick)!.valueScore} vs{" "}
                          {(valuePick === "a" ? gpuB! : gpuA!).valueScore}.
                          At an average UK used price of{" "}
                          {format(winnerOf(valuePick)!.avgUsedUK, BASE_MARKET)}, it delivers more
                          performance for the money.
                        </p>
                      </>
                    )}
                  </div>

                  {/* Performance verdict */}
                  <div className="rounded-xl border border-white/10 bg-secondary/40 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-bold uppercase tracking-widest">
                        Best Raw Performance
                      </span>
                    </div>
                    {perfPick === "tie" ? (
                      <>
                        <p className="font-black font-mono text-lg mb-1">
                          Effectively identical
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          These two score within one point of each other across 1080p,
                          1440p, and 4K. In real-world gaming you won't notice a
                          difference.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-black font-mono text-xl mb-1 break-words">
                          {winnerOf(perfPick)!.name}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {(() => {
                            const pick = winnerOf(perfPick)!;
                            const other = perfPick === "a" ? gpuB! : gpuA!;
                            const diff =
                              (pick.score1080p + pick.score1440p + pick.score4K) / 3 -
                              (other.score1080p + other.score1440p + other.score4K) / 3;
                            const gap =
                              diff < 3
                                ? "small but consistent across all resolutions"
                                : diff < 8
                                ? "noticeable, especially in demanding titles"
                                : "significant across 1080p, 1440p, and 4K";
                            return `Faster across all three resolutions on average. The performance gap is ${gap}.`;
                          })()}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Overall recommendation */}
                <div className="rounded-xl border border-white/10 bg-secondary/20 p-5 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Overall Recommendation
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {overallText(gpuA!, gpuB!, valuePick, perfPick)}
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/deal-checker" className="flex-1">
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-sm text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all">
                      Check a Used Deal
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                  <Link href="/gpus" className="flex-1">
                    <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-secondary/40 px-5 py-3 font-semibold text-sm hover:bg-secondary/60 active:scale-[0.98] transition-all">
                      Browse All GPUs
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
}
