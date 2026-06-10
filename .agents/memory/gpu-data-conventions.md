---
name: GPU platform data conventions
description: Scoring model, search architecture, brand aliases, and data audit decisions for GPUValue platform
---

## Search architecture
- Core search/matching logic lives in the generic `@/lib/search` (`hardwareMatchesQuery`, `searchHardware`, `GPU_BRAND_ALIASES`) — the multi-hardware foundation. GPU code delegates to it; never reimplement matching in `gpus.ts` or a page.
- Brand aliases are GPU-category data in `GPU_BRAND_ALIASES` (`radeon`→amd, `geforce`→nvidia, `arc`→intel). Add new GPU aliases there, not inside the generic matcher.
- `gpuMatchesQuery(g, q)` wraps `hardwareMatchesQuery` passing `GPU_BRAND_ALIASES` + `[g.vram]` as extra searchable field. `searchGPUs` wraps `searchHardware`; `searchAllGPUs` (Hero) shapes results into `SearchResult`.

## Shared hardware foundation
- `GPU extends BaseHardware` (`@/types/hardware`); shared pricing (`@/lib/pricing` checkDeal), search (`@/lib/search`), and UI utils (`@/lib/hardware-utils`) are category-agnostic so future CPU/RAM/Motherboard reuse them unchanged. GPUs are intentionally the only public category.
- **Intentional UI-shade deviations that look like DRY violations — do NOT "consolidate":** `GPUCard.tsx` keeps a local `getBrandColor` using `bg-*-600` (shared `getBrandDot` is `bg-*-500`); `Hero.tsx` keeps a local score-text variant with 90/80 thresholds (shared `getScoreTextColor` is 90/75). Both differ deliberately to preserve exact pixel UI. **Why:** task required preserving all existing UI; merging them into the shared utils would silently change colors.
- Generic `checkDeal(item, price, noun="item")` takes a `noun` so the GPU caller passes `"card"` to keep the original "...if the card is in good condition" wording. Future categories pass their own noun.

## Scoring model (relative benchmarks, not FPS)
- Scores (score1080p, score1440p, score4K) are 1–100 relative performance bands, not computed from a formula.
- Key reference points: RTX 3080=79/78/74, RTX 4070=78/76/67 (near-equal), RTX 3070=71/69/58, RTX 2080 Ti=70/68/57 (RTX 3070 tier), RTX 4060 Ti=68/63/48, RX 6600=51/48/34, GTX 1080 Ti=56/51/36.
- valueScore is editorial, not computed. It reflects performance-per-pound at UK used prices.
- **To add a new GPU:** slot its scores BETWEEN existing anchors of known-faster and known-slower cards (keep monotonic within a tier), then set valueScore editorially from its UK used price vs that performance.
- **Intel Arc anchor is intentionally inflated vs the NVIDIA/AMD ladder** — Arc B580 s1080p=82 sits above the RTX 4060 Ti=68 / RX 9060 XT 16GB=70 tier even though they are real-world peers. All Arc cards (B570, A770/A750/A580/A380) were calibrated DOWN from the B580 anchor for internal consistency, so cross-brand Arc comparisons read optimistically. **Why:** B580 was the pre-existing anchor and the task only added cards. **How to apply:** do NOT "fix" one Arc card in isolation — recalibrate the whole Arc tier together (lower B580/B570 toward the 4060 Ti tier) if ever changing it.

## Data bugs fixed in audit
- RX 6800 pricing was reversed (non-XT £230 > XT £198 despite being slower) → fixed to £175/£148.
- Arc B580 scores were inflated (87 at 1080p, above RTX 3090 Ti=86) → corrected to 82/76/62.
- RTX 4070 scores were too low (73, below RTX 3080=79) → corrected to 78/76/67.
- RTX 2080 Ti equalled RTX 4070 at 73 → corrected to 70/68/57 (RTX 3070 tier).
- RTX 5090 verdict was "Avoid" (val=71) — changed to "Wait" for consistency (RX 6950 XT val=70 = Wait).

## Conventions
- `getUsedGPUBySlug` was removed (duplicate of `getGPUBySlug`, unused).
- Animation stagger in gpus.tsx capped at `Math.min(i * 0.04, 0.3)` — uncapped caused 1.72s delay for last card.
- Hero.tsx search: all results are type "new" (→ /gpu/:slug). The "used" type/section was dead code — removed.
- checkDeal "Slightly Overpriced" target price: show `avg`, not `avg * 1.02`.
- Rankings page (`gpus.tsx`) "Price" sort uses `gpu.msrp`, NOT `avgUsedUK`. **Why:** `GPUCard` displays MSRP, so sorting by msrp keeps the visible card prices in order; sorting by UK used price would look broken. **How to apply:** if the card is ever changed to show the UK used price, switch the sort field (and the "Sorted by MSRP" subtitles) to `avgUsedUK` in lockstep.

## Compare page ("GPU Face-Off")
- All comparison dimensions beyond the stored fields (efficiency = avg/tdp*100, futureProofIndex, buyer recs, upgrade verdict) are DERIVED display-only in `@/lib/compare-engine` (`buildComparison`). It only reads GPU fields and returns new objects — never mutate scores/rankings/calibration here.
- **Single source of truth for "which card is faster":** every section that asks this (Winner Dashboard perf tile, Category Battles, Upgrade Verdict) must use the SAME perf decision + epsilon. `buildUpgrade`'s `faster` is set to `perf`, not a second `decide(...)` call. **Why:** an independent epsilon (e.g. 1 vs 1.5) makes borderline pairs show "X% faster" in the dashboard yet "sidegrade/trade blows" in the upgrade verdict. **How to apply:** if you add another "faster?" surface, reuse `comparison.perf`, don't recompute.
- Brand accent Tailwind classes (`@/lib/brand-accent`, NVIDIA emerald/AMD red/Intel sky) are kept as LITERAL full class strings so the JIT compiler emits them — never build them dynamically (`text-${color}-400`). Kept separate from `hardware-utils` on purpose.

## Currency display (multi-currency GBP/USD/EUR)
- **Stored prices use MIXED base currencies — never normalize the data:** `gpu.msrp` is USD; `gpu.avgUsedUK` and `gpu.cexPrice` are GBP. Constants `BASE_MSRP`/`BASE_MARKET` in `@/lib/currency` encode this. **Why:** msrp is a USD launch price while avgUsedUK/cexPrice are GBP market facts; rewriting ~100 records to one base risks touching value-score inputs (forbidden) for zero display benefit.
- Conversion happens at DISPLAY time ONLY, via `useCurrency()` (`@/contexts/CurrencyContext`): `format(amount, base)` converts base→active currency, rounds, prefixes symbol. Every displayed price MUST route through it. Sort/winner/`numeric()` logic stays on RAW stored values (conversion is monotonic, so order is unaffected).
- Adding a currency = one entry each in `CURRENCIES`, `USD_RATES`, `CURRENCY_ORDER`. Rates are static (1 USD = N), approximate by design.
- Persistence: localStorage key `gpuvalue:currency` (validated via `isCurrencyCode`, default GBP), wrapped in try/catch.
- Deal-checker input is entered in the ACTIVE currency, then converted to GBP for the GBP-based `checkDeal` engine + the £5000 sanity cap. `checkDeal` takes an optional `formatPrice` (default `£`) so its recommendation string shows the active currency.
- **Known non-converted strings (intentional):** `summaryLines` prose and `searchAllGPUs` `meta` keep hardcoded £/$. The prose is factual UK-market commentary; `meta` is dead for display (Hero never renders it). If a future UI renders `meta`, route it through the formatter.

**Why:** These decisions ensure data consistency, prevent future regressions, and document the scoring calibration for future GPU additions.
