# Contributing

- Keep tenant scoping in backend services and reinforce tenant-owned tables with PostgreSQL RLS.
- Validate request payloads at the API boundary; fail closed on invalid identity or tenant context.
- Never place credentials or real patient data in source control, fixtures, logs, or screenshots.
- Keep drug-information claims grounded in retrieved approved passages; no dosage, diagnosis, or treatment instructions.
- Add tests for permissions, tenant isolation, and concurrency behavior when implementing those modules.
- Never run destructive migrations or seed writes against the shared Manus-managed database. Use isolated/local PostgreSQL for schema verification.
- Do not commit or push unless the repository owner asks.
