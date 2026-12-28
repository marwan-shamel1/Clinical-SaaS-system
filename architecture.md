# Architecture — Clinical & Pharmacy SaaS

## Phase 1 architecture
A modular monorepo: React/Vite SPA → Express REST API and Socket.io → PostgreSQL through Prisma. The FastAPI `rag-service` is an internal stateless service boundary; Phase 1 only reserves its folder and health contract. Redis is reserved for caching, rate limits, and presence. Nginx is the future reverse-proxy boundary; it must not expose the RAG service publicly.

## Data and tenant isolation
PostgreSQL is the product database of record because the PRD requires transactional booking semantics and Row-Level Security. Tenant-owned records carry `tenant_id`; server middleware will establish the database session setting within a transaction and policies will enforce tenant visibility as defense in depth. `master_drugs` is a platform-wide catalog managed by `SUPER_ADMIN`, separate from tenant inventory. RAG inventory is a separate, tenant-scoped data path and must never be blended into medical evidence passages.

**Platform constraint:** Webdev's provisioned managed database is MySQL-compatible, not PostgreSQL. This project uses `DATABASE_URL` for PostgreSQL as documented by the product and Docker development setup; do not run Prisma migrations or SQL against the Webdev-managed MySQL database. Revisit external PostgreSQL secret/deployment wiring before any hosted persistence is enabled.

## Security boundaries
- The Express API is the trust boundary for end-user authentication, RBAC, and tenant context.
- The RAG service is private-network only and authenticates backend-to-service calls with a service token and signed tenant context.
- Never log password values, bearer tokens, raw health summaries, or unnecessary PII.
- Health/readiness endpoints expose no secrets or database details.

## Repository structure
- `backend/`: API, Prisma schema/migrations, middleware, modules and tests.
- `frontend/`: role-based SPA and shared API/types.
- `rag-service/`: future FastAPI adapter and evaluation harness; existing model/corpus remain external assets.
- `infra/`: local Postgres/Redis, reverse-proxy configuration and RLS SQL.
- `docs/`: product specification and API documentation.

## Visual direction
Three distinct directions considered: **Clinical Modernism** (0.061): restrained clinical typography and spacious surfaces; **Civic Utility** (0.044): dense, highly legible operator tools; **Warm Care** (0.032): softer, patient-centered visual language. Selected: **Clinical Modernism**, balancing trust, clarity and efficient clinic/pharmacy workflows.

- **Design movement:** Clinical Modernism with editorial typography and precise information hierarchy.
- **Core principles:** safety before speed; calm clarity; roles and tenant context remain visible; data density is progressive.
- **Color philosophy:** deep teal for trust and actions, warm off-white for long sessions, muted slate for metadata, and restrained amber/red only for warnings and escalation.
- **Layout paradigm:** role-specific workspaces with a persistent navigation rail and contextual work areas; prioritize usable tables/forms over decorative centered grids.
- **Signature elements:** clear tenant/branch context chip; citation cards with source labels; explicit escalation state badge.
- **Interaction philosophy:** confirmations for consequential state changes, inline validation, and visible status transitions.
- **Animation:** brief 120–180ms transitions for menus and status changes; no motion that delays safety-critical alerts; honor reduced-motion preferences.
- **Typography:** system sans-serif stack for Arabic/English with generous Arabic line height; compact numeric/tabular style for prices, counts and IDs.
- **Brand essence:** operational software for trusted neighborhood care; precise, calm, accountable.
- **Brand voice:** concise professional English in staff surfaces and plain Arabic for patient drug-information replies. Example: “راجع حالة الفرع قبل تحديث المخزون.” / “المعلومة دي من النشرة المعتمدة؛ لو محتاج توضيح، نوصلك بصيدلي.”
- **Wordmark/logo:** typographic wordmark with a simple pharmacy-cross/clinic-link motif, to be designed later rather than shipping an unapproved logo.
- **Signature brand color:** deep teal, reserved for primary actions and trusted status.
