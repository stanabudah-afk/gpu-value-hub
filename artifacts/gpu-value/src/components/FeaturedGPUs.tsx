import { motion } from "framer-motion";
import { GPUCard } from "./GPUCard";

const GPUs = [
  {
    name: "RTX 5080",
    brand: "NVIDIA" as const,
    price: 999,
    score: 88,
    verdict: "Excellent 4K performance but steep pricing",
  },
  {
    name: "RX 9070 XT",
    brand: "AMD" as const,
    price: 549,
    score: 94,
    verdict: "Best value card of the generation",
  },
  {
    name: "RTX 5070 Ti",
    brand: "NVIDIA" as const,
    price: 749,
    score: 82,
    verdict: "Strong performer, slightly overpriced",
  },
  {
    name: "RX 9070",
    brand: "AMD" as const,
    price: 479,
    score: 91,
    verdict: "Phenomenal value for 1440p gaming",
  },
  {
    name: "RTX 5090",
    brand: "NVIDIA" as const,
    price: 1999,
    score: 71,
    verdict: "Fastest GPU ever made, hard to justify",
  },
  {
    name: "Arc B580",
    brand: "Intel" as const,
    price: 249,
    score: 89,
    verdict: "Surprise pick for budget 1080p builders",
  },
];

export function FeaturedGPUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Trending Verdicts</h2>
            <p className="text-muted-foreground mt-2">The most searched GPUs right now.</p>
          </div>
          <button className="text-sm font-medium text-primary hover:underline underline-offset-4">
            View All GPU Rankings →
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GPUs.map((gpu, index) => (
            <motion.div
              key={gpu.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <GPUCard {...gpu} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
