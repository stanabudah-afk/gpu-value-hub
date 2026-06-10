import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GPUCard } from "@/components/GPUCard";
import { ALL_GPUS } from "@/data/gpus";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

type Brand = "All" | "NVIDIA" | "AMD" | "Intel";

export default function GPUsPage() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const initialQ = params.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [brand, setBrand] = useState<Brand>("All");

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  const filtered = ALL_GPUS.filter((gpu) => {
    const q = query.toLowerCase().trim();
    const matchesSearch =
      !q ||
      gpu.name.toLowerCase().includes(q) ||
      gpu.brand.toLowerCase().includes(q) ||
      gpu.slug.includes(q) ||
      gpu.vram.toLowerCase().includes(q);
    const matchesBrand = brand === "All" || gpu.brand === brand;
    return matchesSearch && matchesBrand;
  }).sort((a, b) => b.valueScore - a.valueScore);

  const brands: Brand[] = ["All", "NVIDIA", "AMD", "Intel"];

  return (
    <div className="min-h-screen flex flex-col dark bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 border-b border-white/5">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-1">GPU Rankings</h1>
            <p className="text-muted-foreground mb-6">Current-gen GPUs sorted by value score — highest to lowest.</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name or brand..."
                  className="pl-9 pr-9 bg-secondary border-white/10"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBrand(b)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      brand === b
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-4">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center py-20 text-muted-foreground gap-3">
                <Search className="h-10 w-10 opacity-30" />
                <p className="font-semibold">No GPUs found</p>
                <p className="text-sm">
                  No results for &ldquo;{query}&rdquo;
                  {brand !== "All" ? ` in ${brand}` : ""}. Try a different search.
                </p>
                <button
                  onClick={() => { setQuery(""); setBrand("All"); }}
                  className="mt-2 text-primary text-sm hover:underline underline-offset-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs text-muted-foreground mb-5">
                  {filtered.length} GPU{filtered.length !== 1 ? "s" : ""} found
                  {query ? ` for "${query}"` : ""}
                  {brand !== "All" ? ` · ${brand}` : ""}
                </p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((gpu, i) => (
                    <motion.div
                      key={gpu.slug}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                    >
                      <GPUCard
                        slug={gpu.slug}
                        name={gpu.name}
                        brand={gpu.brand}
                        price={gpu.msrp}
                        score={gpu.valueScore}
                        verdict={gpu.shortVerdict}
                      />
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
