# API — Phase 1 scaffold

All future public API routes use `/api/v1/` and the response envelope `{ success, data, error, meta? }`.

## Implemented scaffold routes
- `GET /health` — liveness check; returns service name and status only.
- `GET /api/v1` — API namespace placeholder.

## Planned Phase 1 routes (not implemented yet)
- `POST /auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`
- `POST /auth/invitations/accept`
- `GET /admin/tenants?status=PENDING_VERIFICATION`
- `PATCH /admin/tenants/:id/status`
- Master Drug Catalog CRUD under `/admin/master-drugs`

Protected routes must derive tenant scope from validated identity, not client-supplied tenant IDs.
