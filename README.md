# Clinical & Pharmacy SaaS

Monorepo foundation for the pharmacy and clinic platform described in `requirements.md` and `architecture.md`.

## Structure

- `backend/` — Express + TypeScript API and Prisma schema.
- `frontend/` — React + Vite + TypeScript SPA shell.
- `rag-service/` — FastAPI service boundary; existing model and corpus are not duplicated here.
- `infra/` — local PostgreSQL/Redis and future reverse-proxy configuration.
- `docs/` — product requirements and API notes.

## Local setup

1. Install Node.js 22+ and pnpm 10+.
2. Copy `.env.example` to `.env` and replace development secrets with random values.
3. Start local dependencies with `docker compose -f infra/docker-compose.yml up -d postgres redis`.
4. Run `pnpm install`, then `pnpm db:generate`.
5. Review the Prisma schema and migration plan before running `pnpm db:migrate` against a disposable local database.
6. Run `pnpm dev:api` and `pnpm dev:web` in separate terminals.

The Manus-managed database for this project is MySQL-compatible, but the product specification requires PostgreSQL/RLS. Do not use the platform-provided `DATABASE_URL` for this PostgreSQL schema. No database migration, seed, Git commit, push, or publication runs automatically.

## Phase 1 status

This repository currently contains the Phase 1 scaffold and domain foundations. Authentication flows, invitation delivery, tenant verification UI, and Master Drug Catalog CRUD remain to be implemented and tested.
