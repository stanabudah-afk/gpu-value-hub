export type Brand = "NVIDIA" | "AMD" | "Intel";
export type Verdict = "Buy" | "Wait" | "Avoid";

export interface GPU {
  slug: string;
  name: string;
  brand: Brand;
  msrp: number;
  avgUsedUK: number;
  cexPrice: number;
  vram: string;
  releaseYear: number;
  tdpWatts: number;
  recommendedPSU: number;
  score1080p: number;
  score1440p: number;
  score4K: number;
  valueScore: number;
  verdict: Verdict;
  shortVerdict: string;
  summaryLines: string[];
  featured: boolean;
}

export interface UsedGPU {
  slug: string;
  name: string;
  brand: Brand;
  vram: string;
  avgUsedUK: number;
  cexPrice: number;
  valueScore: number;
}

export type SearchResultType = "new" | "used";

export interface SearchResult {
  type: SearchResultType;
  slug: string;
  name: string;
  brand: Brand;
  valueScore: number;
  /** Only present for type === "new" */
  verdict?: Verdict;
  /** Short label shown in dropdown */
  meta: string;
}

export const ALL_GPUS: GPU[] = [
  {
    slug: "rtx-5090",
    name: "RTX 5090",
    brand: "NVIDIA",
    msrp: 1999,
    avgUsedUK: 1950,
    cexPrice: 1800,
    vram: "32GB GDDR7",
    releaseYear: 2025,
    tdpWatts: 575,
    recommendedPSU: 1000,
    score1080p: 99,
    score1440p: 99,
    score4K: 99,
    valueScore: 71,
    verdict: "Avoid",
    shortVerdict: "Fastest GPU ever made, hard to justify",
    summaryLines: [
      "Absolute peak performance in every category — nothing comes close at 4K.",
      "At £1,600+ in the UK, the price-to-performance ratio is the worst in its generation.",
      "Unless you have specific professional workloads or money is no object, skip it.",
      "The RTX 5080 delivers ~85% of the performance for half the price.",
    ],
    featured: true,
  },
  {
    slug: "rtx-5080",
    name: "RTX 5080",
    brand: "NVIDIA",
    msrp: 999,
    avgUsedUK: 960,
    cexPrice: 890,
    vram: "16GB GDDR7",
    releaseYear: 2025,
    tdpWatts: 360,
    recommendedPSU: 850,
    score1080p: 97,
    score1440p: 97,
    score4K: 95,
    valueScore: 88,
    verdict: "Wait",
    shortVerdict: "Excellent 4K performance but steep pricing",
    summaryLines: [
      "A generational leap in 4K rasterisation — consistently faster than the RTX 4090.",
      "DLSS 4 with Multi Frame Generation is class-leading, particularly at 4K.",
      "At current UK street prices this is expensive; waiting for a price correction pays off.",
      "Strong choice if you're upgrading from a three-generation-old card and game at 4K.",
    ],
    featured: true,
  },
  {
    slug: "rtx-5070-ti",
    name: "RTX 5070 Ti",
    brand: "NVIDIA",
    msrp: 749,
    avgUsedUK: 720,
    cexPrice: 670,
    vram: "16GB GDDR7",
    releaseYear: 2025,
    tdpWatts: 300,
    recommendedPSU: 750,
    score1080p: 95,
    score1440p: 94,
    score4K: 89,
    valueScore: 82,
    verdict: "Wait",
    shortVerdict: "Strong performer, slightly overpriced",
    summaryLines: [
      "Solid 1440p and capable 4K performance — a genuine step up from the RTX 4070 Ti Super.",
      "The RX 9070 XT undercuts it significantly and is often faster in rasterisation.",
      "DLSS 4 gives NVIDIA the edge in ray-traced and AI-heavy titles.",
      "Worth buying only if you're in the NVIDIA ecosystem and prices drop closer to MSRP.",
    ],
    featured: true,
  },
  {
    slug: "rx-9070-xt",
    name: "RX 9070 XT",
    brand: "AMD",
    msrp: 549,
    avgUsedUK: 530,
    cexPrice: 490,
    vram: "16GB GDDR6",
    releaseYear: 2025,
    tdpWatts: 304,
    recommendedPSU: 700,
    score1080p: 97,
    score1440p: 96,
    score4K: 90,
    valueScore: 94,
    verdict: "Buy",
    shortVerdict: "Best value card of the generation",
    summaryLines: [
      "The clear value winner of the 2025 GPU generation — faster than cards costing £200 more.",
      "16GB of VRAM is future-proof for 1440p and handles demanding 4K textures with ease.",
      "FSR 4 Machine Learning Super Resolution closes the quality gap with DLSS significantly.",
      "A no-brainer upgrade from any RTX 30-series or RX 6000-series card.",
    ],
    featured: true,
  },
  {
    slug: "rx-9070",
    name: "RX 9070",
    brand: "AMD",
    msrp: 479,
    avgUsedUK: 460,
    cexPrice: 425,
    vram: "16GB GDDR6",
    releaseYear: 2025,
    tdpWatts: 220,
    recommendedPSU: 650,
    score1080p: 95,
    score1440p: 93,
    score4K: 85,
    valueScore: 91,
    verdict: "Buy",
    shortVerdict: "Phenomenal value for 1440p gaming",
    summaryLines: [
      "The best GPU for 1440p gaming under £450 — a new benchmark for value.",
      "Lower power consumption than its XT sibling makes it a great fit for smaller builds.",
      "16GB VRAM and strong driver maturity make this a dependable long-term investment.",
      "If you game at 1440p and not 4K, this is arguably the smartest buy of the generation.",
    ],
    featured: true,
  },
  {
    slug: "arc-b580",
    name: "Arc B580",
    brand: "Intel",
    msrp: 249,
    avgUsedUK: 220,
    cexPrice: 195,
    vram: "12GB GDDR6",
    releaseYear: 2024,
    tdpWatts: 190,
    recommendedPSU: 550,
    score1080p: 87,
    score1440p: 82,
    score4K: 70,
    valueScore: 89,
    verdict: "Buy",
    shortVerdict: "Surprise pick for budget 1080p builders",
    summaryLines: [
      "Intel's best GPU to date — genuinely competitive with cards costing £80 more.",
      "12GB VRAM at this price point is extraordinary and gives it real longevity.",
      "XeSS upscaling is underrated and performs well in supported titles.",
      "Driver stability has improved massively — early adopter concerns are largely resolved.",
    ],
    featured: true,
  },
];

export const USED_GPUS: UsedGPU[] = [
  {
    slug: "rtx-3060",
    name: "RTX 3060",
    brand: "NVIDIA",
    vram: "12GB GDDR6",
    avgUsedUK: 150,
    cexPrice: 138,
    valueScore: 74,
  },
  {
    slug: "rtx-3070",
    name: "RTX 3070",
    brand: "NVIDIA",
    vram: "8GB GDDR6",
    avgUsedUK: 200,
    cexPrice: 182,
    valueScore: 71,
  },
  {
    slug: "rtx-4060",
    name: "RTX 4060",
    brand: "NVIDIA",
    vram: "8GB GDDR6",
    avgUsedUK: 210,
    cexPrice: 198,
    valueScore: 69,
  },
  {
    slug: "rtx-4070",
    name: "RTX 4070",
    brand: "NVIDIA",
    vram: "12GB GDDR6X",
    avgUsedUK: 330,
    cexPrice: 308,
    valueScore: 76,
  },
  {
    slug: "rx-6600",
    name: "RX 6600",
    brand: "AMD",
    vram: "8GB GDDR6",
    avgUsedUK: 110,
    cexPrice: 98,
    valueScore: 72,
  },
  {
    slug: "rx-6700-xt",
    name: "RX 6700 XT",
    brand: "AMD",
    vram: "12GB GDDR6",
    avgUsedUK: 165,
    cexPrice: 152,
    valueScore: 78,
  },
  {
    slug: "rx-6800",
    name: "RX 6800",
    brand: "AMD",
    vram: "16GB GDDR6",
    avgUsedUK: 230,
    cexPrice: 212,
    valueScore: 80,
  },
];

export function getGPUBySlug(slug: string): GPU | undefined {
  return ALL_GPUS.find((g) => g.slug === slug);
}

export function getUsedGPUBySlug(slug: string): UsedGPU | undefined {
  return USED_GPUS.find((g) => g.slug === slug);
}

/**
 * Searches ALL_GPUS only (new/current-gen cards).
 * Used by the /gpus rankings page.
 */
export function searchGPUs(query: string): GPU[] {
  const q = query.toLowerCase().trim();
  if (!q) return ALL_GPUS;
  return ALL_GPUS.filter(
    (g) =>
      g.name.toLowerCase().includes(q) ||
      g.brand.toLowerCase().includes(q) ||
      g.slug.includes(q)
  );
}

/**
 * Searches both ALL_GPUS and USED_GPUS and returns typed results.
 * Used by the homepage search bar so users can find any GPU.
 */
export function searchAllGPUs(query: string): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const matches: SearchResult[] = [];

  for (const g of ALL_GPUS) {
    if (
      g.name.toLowerCase().includes(q) ||
      g.brand.toLowerCase().includes(q) ||
      g.slug.includes(q)
    ) {
      matches.push({
        type: "new",
        slug: g.slug,
        name: g.name,
        brand: g.brand,
        valueScore: g.valueScore,
        verdict: g.verdict,
        meta: `$${g.msrp} MSRP`,
      });
    }
  }

  for (const g of USED_GPUS) {
    if (
      g.name.toLowerCase().includes(q) ||
      g.brand.toLowerCase().includes(q) ||
      g.slug.includes(q)
    ) {
      matches.push({
        type: "used",
        slug: g.slug,
        name: g.name,
        brand: g.brand,
        valueScore: g.valueScore,
        meta: `Used · ~£${g.avgUsedUK}`,
      });
    }
  }

  return matches;
}

export type DealVerdict =
  | "Excellent Deal"
  | "Good Deal"
  | "Fair Price"
  | "Slightly Overpriced"
  | "Avoid";

export interface DealResult {
  verdict: DealVerdict;
  avgMarketValue: number;
  difference: number;
  percentageDiff: number;
  valueScore: number;
  recommendation: string;
}

export function checkDeal(gpu: UsedGPU, askingPrice: number): DealResult {
  const avg = gpu.avgUsedUK;
  const difference = askingPrice - avg;
  const percentageDiff = ((askingPrice - avg) / avg) * 100;

  let verdict: DealVerdict;
  let recommendation: string;

  if (percentageDiff <= -15) {
    verdict = "Excellent Deal";
    recommendation = `This is well below the average UK used price of £${avg}. Snap it up — just make sure to test it thoroughly before completing the sale.`;
  } else if (percentageDiff <= -5) {
    verdict = "Good Deal";
    recommendation = `Priced below market average. A solid buy if the card is in good condition. Check for any warranty remaining or original packaging.`;
  } else if (percentageDiff <= 5) {
    verdict = "Fair Price";
    recommendation = `This is in line with what the ${gpu.name} typically sells for on the UK used market. Negotiate if you can, but it's not unreasonable.`;
  } else if (percentageDiff <= 20) {
    verdict = "Slightly Overpriced";
    recommendation = `The seller is asking more than the going rate. Try negotiating down to around £${Math.round(avg * 1.02)} or look for better-priced listings.`;
  } else {
    verdict = "Avoid";
    recommendation = `Significantly overpriced. The average UK used price is £${avg}. Walk away and wait for a better deal — they come up regularly.`;
  }

  return {
    verdict,
    avgMarketValue: avg,
    difference,
    percentageDiff,
    valueScore: gpu.valueScore,
    recommendation,
  };
}
