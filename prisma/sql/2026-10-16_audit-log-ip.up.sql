-- Additive: the client IP shown in the admin Activity log
-- (src/lib/server/auditLog.ts). Generated with `prisma migrate diff`,
-- applied with `prisma db execute`. The column is nullable, so code
-- deployed before this change keeps working against the migrated database.

-- AlterTable
ALTER TABLE `AuditLog` ADD COLUMN `ip` VARCHAR(64) NULL;
