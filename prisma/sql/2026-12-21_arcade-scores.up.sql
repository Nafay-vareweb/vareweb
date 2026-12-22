-- Additive: the global Rift Runner leaderboard on /gaming (see ArcadeScore in
-- prisma/schema.prisma and src/lib/server/arcade.ts). New table only, so code
-- deployed before this change keeps working, and the arcade shows scores from
-- the player's own device until the table exists. Generated with
-- `prisma migrate diff`; apply with
-- `npx prisma db execute --file prisma/sql/2026-12-21_arcade-scores.up.sql`.

-- CreateTable
CREATE TABLE `ArcadeScore` (
    `id` VARCHAR(32) NOT NULL,
    `name` VARCHAR(3) NOT NULL,
    `score` INTEGER NOT NULL,
    `wave` INTEGER NOT NULL,
    `kills` INTEGER NOT NULL DEFAULT 0,
    `ship` VARCHAR(16) NOT NULL,
    `won` BOOLEAN NOT NULL DEFAULT false,
    `seconds` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `ArcadeScore_score_idx`(`score`),
    INDEX `ArcadeScore_updatedAt_idx`(`updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
