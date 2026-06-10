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
- Rankings page (`gpus.tsx`) "Price" sort uses `gpu.msrp`, NOT `avgUsedUK`. **Why:** `GPUCard` displays `$msrp` (labeled "MSRP"), so sorting by msrp keeps the visible card prices in order; sorting by UK used price would look broken. **How to apply:** if the card is ever changed to show the UK used price, switch the sort field (and the "Sorted by MSRP" subtitles) to `avgUsedUK` in lockstep.

**Why:** These decisions ensure data consistency, prevent future regressions, and document the scoring calibration for future GPU additions.
