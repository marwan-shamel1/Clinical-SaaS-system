# Requirements — Clinical & Pharmacy SaaS

## Product scope
Build a multi-tenant clinical and pharmacy SaaS for approved pharmacies and clinics, their staff, patients, and super admins. Patient-facing drug information is Arabic-first, grounded only in approved FDA label passages, and escalates sensitive questions to a pharmacist. The platform is informational and is not a diagnostic or prescribing system.

## Phase 1 scope
- Establish a monorepo with `backend/`, `frontend/`, `rag-service/`, `infra/`, and `docs/`.
- Backend foundation: Node.js, Express, TypeScript, Prisma, configuration validation, health endpoint, error handling and versioned API routing.
- Frontend foundation: React, Vite and TypeScript with role-oriented route placeholders and Arabic/RTL readiness.
- PostgreSQL data model foundation with tenant ownership, RLS policy template, and Master Drug Catalog fields aligned to RAG `drug_id`.
- Email/password accounts, access/refresh-token lifecycle, RBAC and tenant-scoped invitations are Phase 1 requirements; this scaffold does not claim those flows are implemented yet.
- Tenant verification and super-admin catalog management are Phase 1 domain requirements; service/UI implementations can follow as separate increments.
- Preserve existing Git remotes, branches and files. Do not commit, push, publish, or run migrations against a shared production database unless explicitly requested.

## Global safety and isolation constraints
- Never leak another tenant's stock, price, branch, or quantity.
- Derive tenant scope from verified identity on protected routes; never trust a client-supplied tenant identifier as authorization.
- RAG is information-only: no dosage instructions, diagnosis, or treatment directives; cite every factual drug-information sentence and escalate red flags.
- Keep sensitive health information out of ordinary audit logs; minimize PII.

## Stack and compatibility constraints
- Backend: Node.js + Express + TypeScript + Prisma + Socket.io.
- Frontend: React + Vite + TypeScript.
- Data: PostgreSQL with RLS; Redis and object storage are planned infrastructure capabilities.
- RAG: Python + FastAPI wrapper around the existing model/corpus/assets; do not recreate those assets.
- The Manus-managed Webdev database available to this project is MySQL-compatible, while this product spec requires PostgreSQL/RLS. The scaffold therefore declares PostgreSQL and does not bind application code to the managed MySQL `DATABASE_URL`.

## Out of scope for Phase 1
RAG model/retrieval implementation, inventory CRUD, live chat delivery, appointment booking, consultations, billing, prescription workflows, production deployment, and public publishing.
