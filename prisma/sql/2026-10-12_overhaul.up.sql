-- Additive migration for the dashboard / notifications / leads / email /
-- promo automation / blog ALT-text overhaul. Generated with
-- `prisma migrate diff` and applied with `prisma db execute`.
-- Every new column is nullable or has a default, so code deployed before
-- this change keeps working against the migrated database.
-- Equivalent to `npm run db:push -- --accept-data-loss` (the "data loss"
-- prompt is only Prisma's generic warning about the three new unique
-- indexes, which cover brand-new all-NULL columns).

-- AlterTable
ALTER TABLE `AdminUser` ADD COLUMN `notificationsSeenAt` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `BlogPost` ADD COLUMN `featuredImageAlt` TEXT NULL,
    ADD COLUMN `featuredImageDecorative` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `featuredImageHeight` INTEGER NULL,
    ADD COLUMN `featuredImageWidth` INTEGER NULL;

-- AlterTable
ALTER TABLE `Lead` ADD COLUMN `assignedToId` VARCHAR(191) NULL,
    ADD COLUMN `dedupeBucket` INTEGER NULL,
    ADD COLUMN `dedupeHash` VARCHAR(191) NULL,
    ADD COLUMN `followUpAt` DATETIME(3) NULL,
    ADD COLUMN `notes` TEXT NULL,
    ADD COLUMN `searchText` TEXT NULL,
    ADD COLUMN `statusChangedAt` DATETIME(3) NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `Notification` ADD COLUMN `announcementId` VARCHAR(191) NULL,
    ADD COLUMN `dedupeKey` VARCHAR(191) NULL,
    ADD COLUMN `deletedAt` DATETIME(3) NULL,
    ADD COLUMN `readAt` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `PromoBanner` ADD COLUMN `customizedAt` DATETIME(3) NULL,
    ADD COLUMN `deletedAt` DATETIME(3) NULL,
    ADD COLUMN `eventDate` DATETIME(3) NULL,
    ADD COLUMN `eventKey` VARCHAR(191) NULL,
    ADD COLUMN `eventYear` INTEGER NULL,
    ADD COLUMN `source` VARCHAR(191) NOT NULL DEFAULT 'MANUAL',
    MODIFY `theme` ENUM('HALLOWEEN', 'THANKSGIVING', 'CHRISTMAS', 'NEW_YEAR', 'VALENTINES', 'JULY_FOURTH', 'BLACK_FRIDAY', 'CUSTOM', 'ST_PATRICKS', 'EASTER', 'MOTHERS_DAY', 'FATHERS_DAY', 'BACK_TO_SCHOOL', 'CYBER_MONDAY', 'PATRIOTIC') NOT NULL;

-- CreateTable
CREATE TABLE `EmailTemplate` (
    `key` VARCHAR(191) NOT NULL,
    `enabled` BOOLEAN NOT NULL DEFAULT true,
    `subject` TEXT NOT NULL,
    `preheader` TEXT NULL,
    `heading` TEXT NOT NULL,
    `body` TEXT NOT NULL,
    `ctaLabel` VARCHAR(191) NULL,
    `ctaUrl` TEXT NULL,
    `updatedById` VARCHAR(191) NULL,
    `updatedByName` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EmailLog` (
    `id` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(191) NOT NULL,
    `templateKey` VARCHAR(191) NULL,
    `leadId` VARCHAR(191) NULL,
    `toAddress` VARCHAR(191) NOT NULL,
    `toName` VARCHAR(191) NULL,
    `replyTo` VARCHAR(191) NULL,
    `subject` TEXT NOT NULL,
    `html` LONGTEXT NOT NULL,
    `text` LONGTEXT NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'PENDING',
    `attempts` INTEGER NOT NULL DEFAULT 0,
    `maxAttempts` INTEGER NOT NULL DEFAULT 3,
    `nextAttemptAt` DATETIME(3) NULL,
    `lockedUntil` DATETIME(3) NULL,
    `providerMessageId` VARCHAR(191) NULL,
    `providerResponse` TEXT NULL,
    `lastError` TEXT NULL,
    `acceptedAt` DATETIME(3) NULL,
    `dedupeKey` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `EmailLog_dedupeKey_key`(`dedupeKey`),
    INDEX `EmailLog_status_nextAttemptAt_idx`(`status`, `nextAttemptAt`),
    INDEX `EmailLog_leadId_idx`(`leadId`),
    INDEX `EmailLog_kind_createdAt_idx`(`kind`, `createdAt`),
    INDEX `EmailLog_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AppSetting` (
    `key` VARCHAR(191) NOT NULL,
    `value` JSON NOT NULL,
    `updatedBy` VARCHAR(191) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `JobLock` (
    `name` VARCHAR(191) NOT NULL,
    `owner` VARCHAR(191) NOT NULL,
    `lockedUntil` DATETIME(3) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`name`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `JobRun` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `trigger` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `detail` JSON NULL,
    `error` TEXT NULL,
    `startedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `finishedAt` DATETIME(3) NULL,

    INDEX `JobRun_name_startedAt_idx`(`name`, `startedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Lead_createdAt_idx` ON `Lead`(`createdAt`);

-- CreateIndex
CREATE INDEX `Lead_status_createdAt_idx` ON `Lead`(`status`, `createdAt`);

-- CreateIndex
CREATE INDEX `Lead_assignedToId_status_idx` ON `Lead`(`assignedToId`, `status`);

-- CreateIndex
CREATE INDEX `Lead_followUpAt_idx` ON `Lead`(`followUpAt`);

-- CreateIndex
CREATE UNIQUE INDEX `Lead_dedupeHash_dedupeBucket_key` ON `Lead`(`dedupeHash`, `dedupeBucket`);

-- CreateIndex
CREATE INDEX `Notification_employeeId_deletedAt_createdAt_idx` ON `Notification`(`employeeId`, `deletedAt`, `createdAt`);

-- CreateIndex
CREATE INDEX `Notification_announcementId_idx` ON `Notification`(`announcementId`);

-- CreateIndex
CREATE UNIQUE INDEX `Notification_employeeId_dedupeKey_key` ON `Notification`(`employeeId`, `dedupeKey`);

-- CreateIndex
CREATE UNIQUE INDEX `PromoBanner_eventKey_eventYear_key` ON `PromoBanner`(`eventKey`, `eventYear`);

-- AddForeignKey
ALTER TABLE `Lead` ADD CONSTRAINT `Lead_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `Employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Notification` ADD CONSTRAINT `Notification_announcementId_fkey` FOREIGN KEY (`announcementId`) REFERENCES `Announcement`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EmailLog` ADD CONSTRAINT `EmailLog_leadId_fkey` FOREIGN KEY (`leadId`) REFERENCES `Lead`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

