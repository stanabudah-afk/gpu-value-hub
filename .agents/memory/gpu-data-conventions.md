---
name: GPU platform data conventions
description: Scoring model, search architecture, brand aliases, and data audit decisions for GPUValue platform
---

## Search architecture
- `gpuMatchesQuery(g, rawQuery)` is the single exported matcher in `gpus.ts` — used by both `searchAllGPUs` (Hero) and `gpus.tsx` rankings filter. Never duplicate this logic.
- Brand aliases: "radeon"→AMD, "geforce"→NVIDIA are handled inside `gpuMatchesQuery`. Add new aliases here only.
- `searchGPUs` wraps `gpuMatchesQuery` for the full GPU array. `searchAllGPUs` additionally shapes results into `SearchResult`.

## Scoring model (relative benchmarks, not FPS)
- Scores (score1080p, score1440p, score4K) are 1–100 relative performance bands, not computed from a formula.
- Key reference points established in audit: RTX 3080=79/78/74, RTX 4070=78/76/67 (near-equal), RTX 3070=71/69/58, RTX 2080 Ti=70/68/57 (RTX 3070 tier), Arc B580=82/76/62.
- valueScore is editorial, not computed. It reflects performance-per-pound at UK used prices.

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

**Why:** These decisions ensure data consistency, prevent future regressions, and document the scoring calibration for future GPU additions.
