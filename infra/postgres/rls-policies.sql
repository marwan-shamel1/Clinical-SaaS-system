-- Apply only after Prisma creates tenant-owned tables. Execute per request transaction:
-- SELECT set_config('app.current_tenant_id', '<verified UUID>', true);
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation_tenants ON tenants USING (id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY tenant_isolation_users ON users USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
-- SUPER_ADMIN access requires a separately controlled DB role/policy; do not trust a client flag.
