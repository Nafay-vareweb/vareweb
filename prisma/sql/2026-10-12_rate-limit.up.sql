-- Additive: counters for the database-backed rate limiter
-- (src/lib/server/rateLimit.ts). Generated with `prisma migrate diff`,
-- applied with `prisma db execute`. No existing table is touched.

-- CreateTable
CREATE TABLE `RateLimit` (
    `key` VARCHAR(64) NOT NULL,
    `count` INTEGER NOT NULL DEFAULT 0,
    `resetAt` DATETIME(3) NOT NULL,

    INDEX `RateLimit_resetAt_idx`(`resetAt`),
    PRIMARY KEY (`key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
