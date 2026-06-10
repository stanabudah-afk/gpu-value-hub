import { useParams, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getGPUBySlug, type GPU } from "@/data/gpus";
import { ArrowLeft, Zap, Calendar, HardDrive, Cpu, Gauge, TrendingUp, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

function ScoreBar({ label, score }: { label: string; score: number }) {
  const color =
    score >= 90 ? "bg-green-500" : score >= 75 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div>
      <div className="flex justify-between mb-1.5 text-sm">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="font-bold tabular-nums">{score}/100</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/10">
        <motion.div
          className={`h-2 rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-secondary/40 p-4 flex items-start gap-3">
      <div className="mt-0.5 text-primary shrink-0">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
        <p className="font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}

function VerdictBanner({ verdict }: { verdict: GPU["verdict"] }) {
  const config = {
    Buy: {
      bg: "bg-green-500/10 border-green-500/30",
      text: "text-green-400",
      label: "Buy",
      description: "This GPU offers strong value at its current price. We recommend it.",
    },
    Wait: {
      bg: "bg-yellow-500/10 border-yellow-500/30",
      text: "text-yellow-400",
      label: "Wait",
      description: "Performance is solid but pricing makes it hard to fully recommend right now.",
    },
    Avoid: {
      bg: "bg-red-500/10 border-red-500/30",
      text: "text-red-400",
      label: "Avoid",
      description: "There are better options at this price point. We don't recommend buying this now.",
    },
  }[verdict];

  return (
    <div className={`rounded-xl border p-5 ${config.bg}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className={`text-3xl font-black uppercase tracking-widest ${config.text}`}>
          {config.label}
        </span>
      </div>
      <p className="text-muted-foreground text-sm">{config.description}</p>
    </div>
  );
}

export default function GPUAnalysis() {
  const { slug } = useParams<{ slug: string }>();
  const gpu = getGPUBySlug(slug);

  if (!gpu) {
    return (
      <div className="min-h-screen flex flex-col dark bg-background text-foreground">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">GPU Not Found</h1>
            <p className="text-muted-foreground mb-6">We don't have data for that GPU yet.</p>
            <Link href="/gpus" className="text-primary hover:underline">Browse all GPUs →</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const getBrandColor = (brand: string) => {
    if (brand === "NVIDIA") return "bg-green-600";
    if (brand === "AMD") return "bg-red-600";
    return "bg-blue-600";
  };

  const getScoreColor = (score: number) =>
    score >= 90
      ? "bg-green-500/20 text-green-400 border-green-500/30"
      : score >= 80
      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      : "bg-red-500/20 text-red-400 border-red-500/30";

  return (
    <div className="min-h-screen flex flex-col dark bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-10 max-w-5xl">
          <Link
            href="/gpus"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to GPUs
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${getBrandColor(gpu.brand)}`}></span>
                  <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    {gpu.brand}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black font-mono tracking-tight mb-2">
                  {gpu.name}
                </h1>
                <p className="text-muted-foreground text-lg">{gpu.shortVerdict}</p>
              </div>

              <div className={`flex flex-col items-center justify-center rounded-xl border px-6 py-4 ${getScoreColor(gpu.valueScore)} shrink-0`}>
                <span className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">Value Score</span>
                <span className="text-5xl font-black leading-none">{gpu.valueScore}</span>
                <span className="text-xs opacity-70 mt-1">/ 100</span>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mb-8">
              <VerdictBanner verdict={gpu.verdict} />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/5 bg-secondary/40 p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">MSRP</p>
                  <p className="text-2xl font-black">${gpu.msrp}</p>
                </div>
                <div className="rounded-lg border border-white/5 bg-secondary/40 p-4 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Used UK</p>
                  <p className="text-2xl font-black">£{gpu.avgUsedUK}</p>
                </div>
                <div className="rounded-lg border border-white/5 bg-secondary/40 p-4 text-center col-span-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Typical CEX Price</p>
                  <p className="text-2xl font-black">£{gpu.cexPrice}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 mb-8">
              <StatCard icon={<HardDrive className="h-5 w-5" />} label="VRAM" value={gpu.vram} />
              <StatCard icon={<Calendar className="h-5 w-5" />} label="Release Year" value={String(gpu.releaseYear)} />
              <StatCard icon={<Zap className="h-5 w-5" />} label="Power Draw" value={`${gpu.tdpWatts}W TDP`} />
              <StatCard icon={<Cpu className="h-5 w-5" />} label="Recommended PSU" value={`${gpu.recommendedPSU}W`} />
              <StatCard icon={<Gauge className="h-5 w-5" />} label="Manufacturer" value={gpu.brand} />
              <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Verdict" value={gpu.verdict} />
            </div>

            <div className="rounded-xl border border-white/5 bg-secondary/30 p-6 mb-8">
              <h2 className="text-lg font-bold mb-6">Gaming Performance</h2>
              <div className="flex flex-col gap-5">
                <ScoreBar label="1080p Score" score={gpu.score1080p} />
                <ScoreBar label="1440p Score" score={gpu.score1440p} />
                <ScoreBar label="4K Score" score={gpu.score4K} />
              </div>
            </div>

            <div className="rounded-xl border border-white/5 bg-secondary/30 p-6 mb-8">
              <h2 className="text-lg font-bold mb-4">Our Verdict</h2>
              <ul className="space-y-3">
                {gpu.summaryLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0"></span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold mb-1">Buying a used {gpu.name}?</p>
                <p className="text-sm text-muted-foreground">
                  Check whether the price you've been quoted is a good deal.
                </p>
              </div>
              <Link href="/deal-checker">
                <button className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-sm text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap">
                  <ShoppingCart className="h-4 w-4" />
                  Used Deal Checker
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
