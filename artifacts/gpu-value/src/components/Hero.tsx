import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { searchGPUs, type GPU } from "@/data/gpus";
import { Link, useLocation } from "wouter";

export function Hero() {
  const [query, setQuery] = useState("");
  const [, navigate] = useLocation();

  const results = query.trim().length > 0 ? searchGPUs(query) : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length === 1) {
      navigate(`/gpu/${results[0].slug}`);
    } else if (query.trim()) {
      navigate(`/gpus?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-400";
    if (score >= 80) return "text-yellow-400";
    return "text-red-400";
  };

  const getVerdictBg = (verdict: GPU["verdict"]) => {
    if (verdict === "Buy") return "bg-green-500/20 text-green-400";
    if (verdict === "Wait") return "bg-yellow-500/20 text-yellow-400";
    return "bg-red-500/20 text-red-400";
  };

  return (
    <section id="search" className="relative overflow-hidden pt-24 pb-32">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
      <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20"></div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Real-time market analysis
          </div>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
            Find Out If That GPU Is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
              Actually Worth It
            </span>
            .
          </h1>

          <p className="mb-10 text-lg text-muted-foreground md:text-xl leading-relaxed">
            Cut through the marketing noise. We analyze real-world performance against current pricing to give you the objective, no-BS verdict.
          </p>

          <form onSubmit={handleSearch} className="relative mx-auto max-w-2xl group">
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-primary to-blue-600 opacity-25 blur transition duration-1000 group-hover:opacity-50 group-hover:duration-200"></div>
            <div className="relative flex items-center rounded-lg bg-secondary border border-white/10 p-2 shadow-2xl">
              <Search className="ml-3 h-6 w-6 text-muted-foreground shrink-0" />
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a GPU model... e.g. RTX 5080, RX 9070 XT"
                className="border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-6"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mr-2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
              <button
                type="submit"
                className="rounded bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors hidden sm:block"
              >
                Analyze
              </button>
            </div>

            <AnimatePresence>
              {results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-full mt-2 z-50 rounded-lg border border-white/10 bg-[#0f1117] shadow-2xl overflow-hidden"
                >
                  {results.map((gpu) => (
                    <Link
                      key={gpu.slug}
                      href={`/gpu/${gpu.slug}`}
                      onClick={() => setQuery("")}
                      className="flex items-center justify-between px-5 py-3 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span className="font-mono font-bold text-foreground">{gpu.name}</span>
                        <span className="text-xs text-muted-foreground">{gpu.brand}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-bold ${getScoreColor(gpu.valueScore)}`}>
                          {gpu.valueScore}/100
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getVerdictBg(gpu.verdict)}`}>
                          {gpu.verdict}
                        </span>
                      </div>
                    </Link>
                  ))}
                  {results.length === 0 && (
                    <div className="px-5 py-4 text-sm text-muted-foreground">No GPUs found for "{query}"</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
