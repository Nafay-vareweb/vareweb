-- Rollback for 2026-10-16_audit-log-ip.up.sql. Drops the recorded IP
-- addresses only; every other audit-log field is untouched. Roll the
-- application code back first.
ALTER TABLE `AuditLog` DROP COLUMN `ip`;
