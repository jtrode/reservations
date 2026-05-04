# Reservations

Sport-class reservation app for gyms and studios: multi-tenant scheduling, fixed slots per class, weekly quotas per member, and an admin-managed agenda. Built with **Next.js** and **TypeScript** so HTTP handlers can stay thin today and move to a dedicated API later.

## Stack

- **Next.js 16** (App Router, Turbopack dev)
- **TypeScript**, **Tailwind CSS**
- **Prisma 7** + **PostgreSQL** (`pg` via `@prisma/adapter-pg`)
- Domain logic in **`src/domain`** (no React/Next imports); route handlers under **`src/app/api`** call into it

## What’s in place so far

- Next app shell and marketing-style home (`src/app`)
- **`GET /api/health`** — JSON health check wired through `src/domain` as the pattern for future endpoints
- **Prisma schema** — `Tenant`, `User`, `Membership` (role + `weeklyClassQuota`), `ClassSession` (default 90-minute duration, 12 `maxSlots`), `Reservation` (active/cancelled)
- **Initial migration** — `prisma/migrations/20260504200000_init`
- **`getPrisma()`** — shared DB client in `src/lib/prisma.ts`

Auth, reservation flows, and admin UI are not built yet.

## Run locally

### Prerequisites

- Node.js (LTS recommended)
- A **PostgreSQL** instance you can connect to (local Docker, Neon, etc.)

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure the database URL:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `DATABASE_URL` to your Postgres connection string (same format as in `.env.example`).

3. Apply the database schema:

   ```bash
   npm run db:migrate
   ```

   This uses Prisma Migrate (`prisma.config.ts` loads `.env` for the CLI).

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000). Check [http://localhost:3000/api/health](http://localhost:3000/api/health) for the JSON health payload.

### Useful scripts

| Command | Purpose |
|--------|---------|
| `npm run dev` | Next.js dev server |
| `npm run build` | `prisma generate` then production build |
| `npm run start` | Run production server (after `build`) |
| `npm run lint` | ESLint |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate` | Create/apply migrations (dev) |
| `npm run db:push` | Push schema without a migration (prototyping only) |
| `npm run db:studio` | Prisma Studio |

## Project layout (high level)

- `src/app` — routes and UI
- `src/app/api` — HTTP adapters (thin handlers → domain / DB)
- `src/domain` — business rules (framework-agnostic)
- `src/lib` — app infrastructure (e.g. `prisma.ts`)
- `src/generated/prisma` — generated Prisma Client (do not edit)
- `prisma/schema.prisma` — data model
