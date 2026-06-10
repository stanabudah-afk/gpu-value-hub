# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- Main app artifact: `artifacts/gpu-value/` (React + Vite + wouter, dark theme, served at `/`).
- Currency system: `src/lib/currency.ts` (conversion + formatting), `src/contexts/CurrencyContext.tsx` (`useCurrency` hook + provider), `src/components/CurrencySelector.tsx` (navbar £/$/€ control).
- GPU data + deal engine: `src/data/gpus.ts`; generic pricing in `src/lib/pricing.ts`.

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Stored GPU prices use MIXED base currencies: `msrp` is USD; `avgUsedUK` and `cexPrice` are GBP. Convert at display time only (via `useCurrency().format(amount, base)`) — never normalize the stored data, and never sort/compare on converted values (use raw fields).
- Do not change GPU scores, rankings order, or Intel Arc calibration when touching pricing — they are deliberately calibrated (see `.agents/memory/gpu-data-conventions.md`).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
