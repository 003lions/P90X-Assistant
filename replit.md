# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── p90x-tracker/       # Expo React Native mobile app
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## P90X Tracker App

A mobile app (Expo React Native) that tells you which P90X workout video to play today.

### Features
- Enter program start date → calculates current day in the 90-day program
- Shows today's workout with name, description, duration, and category
- Progress ring showing % completion (Day X of 90)
- Mark workouts as complete (persisted with AsyncStorage)
- Full 90-day schedule view with category filters
- Dark/light mode support

### P90X Schedule
The full 90-day P90X Classic schedule is implemented in `artifacts/api-server/src/lib/p90x-schedule.ts`. It includes:
- Phase 1 (Weeks 1-3): Chest & Back, Plyo, Shoulders & Arms, Yoga, Legs & Back, Kenpo, Rest
- Recovery Week (Week 4): Yoga, Core Synergistics, Kenpo, Stretch cycle
- Phase 2 (Weeks 5-7): Chest/Shoulders/Triceps rotation added
- Recovery Week (Week 8)
- Phase 3 (Weeks 9-11): Alternating phase 1/2 workouts
- Recovery Week (Week 12)
- Final Week (Week 13)

### API Routes
- `GET /api/p90x/today?startDate=YYYY-MM-DD` — returns today's workout based on start date
- `GET /api/p90x/schedule` — returns full 90-day schedule

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request/response validation.

- `pnpm --filter @workspace/api-server run dev` — run the dev server

### `artifacts/p90x-tracker` (`@workspace/p90x-tracker`)

Expo React Native mobile app. Key files:
- `app/index.tsx` — main home screen showing today's workout
- `app/schedule.tsx` — full 90-day schedule view
- `app/_layout.tsx` — root layout with providers
- `components/WorkoutCard.tsx` — reusable workout display card
- `components/ProgressRing.tsx` — SVG progress ring
- `components/StartDatePicker.tsx` — onboarding date picker
- `hooks/useP90XStore.ts` — AsyncStorage-backed state
- `constants/colors.ts` — dark/light theme colors

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI spec (`openapi.yaml`) and Orval config. Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client.

### `scripts` (`@workspace/scripts`)

Utility scripts package.
