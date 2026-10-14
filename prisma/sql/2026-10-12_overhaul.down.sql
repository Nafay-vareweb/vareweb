-- Rollback for 2026-10-12_overhaul.up.sql. Removes everything that
-- migration added. DESTRUCTIVE for the new data only: email templates/log,
-- settings, job history, lead assignments/follow-ups/notes, notification
-- read/delete state, blog image ALT text, and automatic promo campaigns'
-- event metadata. Roll the application code back first.

-- Promo banners using the new themes must be changed or removed before the
-- enum can shrink:
--   UPDATE `PromoBanner` SET `theme` = 'CUSTOM'
--   WHERE `theme` IN ('ST_PATRICKS','EASTER','MOTHERS_DAY','FATHERS_DAY','BACK_TO_SCHOOL','CYBER_MONDAY','PATRIOTIC');

ALTER TABLE `EmailLog` DROP FOREIGN KEY `EmailLog_leadId_fkey`;
ALTER TABLE `Notification` DROP FOREIGN KEY `Notification_announcementId_fkey`;
ALTER TABLE `Lead` DROP FOREIGN KEY `Lead_assignedToId_fkey`;

DROP TABLE `JobRun`;
DROP TABLE `JobLock`;
DROP TABLE `AppSetting`;
DROP TABLE `EmailLog`;
DROP TABLE `EmailTemplate`;

DROP INDEX `PromoBanner_eventKey_eventYear_key` ON `PromoBanner`;
ALTER TABLE `PromoBanner`
  DROP COLUMN `customizedAt`,
  DROP COLUMN `deletedAt`,
  DROP COLUMN `eventDate`,
  DROP COLUMN `eventKey`,
  DROP COLUMN `eventYear`,
  DROP COLUMN `source`,
  MODIFY `theme` ENUM('HALLOWEEN', 'THANKSGIVING', 'CHRISTMAS', 'NEW_YEAR', 'VALENTINES', 'JULY_FOURTH', 'BLACK_FRIDAY', 'CUSTOM') NOT NULL;

DROP INDEX `Notification_employeeId_dedupeKey_key` ON `Notification`;
DROP INDEX `Notification_announcementId_idx` ON `Notification`;
DROP INDEX `Notification_employeeId_deletedAt_createdAt_idx` ON `Notification`;
ALTER TABLE `Notification`
  DROP COLUMN `announcementId`,
  DROP COLUMN `dedupeKey`,
  DROP COLUMN `deletedAt`,
  DROP COLUMN `readAt`;

DROP INDEX `Lead_dedupeHash_dedupeBucket_key` ON `Lead`;
DROP INDEX `Lead_followUpAt_idx` ON `Lead`;
DROP INDEX `Lead_assignedToId_status_idx` ON `Lead`;
DROP INDEX `Lead_status_createdAt_idx` ON `Lead`;
DROP INDEX `Lead_createdAt_idx` ON `Lead`;
ALTER TABLE `Lead`
  DROP COLUMN `assignedToId`,
  DROP COLUMN `dedupeBucket`,
  DROP COLUMN `dedupeHash`,
  DROP COLUMN `followUpAt`,
  DROP COLUMN `notes`,
  DROP COLUMN `searchText`,
  DROP COLUMN `statusChangedAt`,
  DROP COLUMN `updatedAt`;

ALTER TABLE `BlogPost`
  DROP COLUMN `featuredImageAlt`,
  DROP COLUMN `featuredImageDecorative`,
  DROP COLUMN `featuredImageHeight`,
  DROP COLUMN `featuredImageWidth`;

ALTER TABLE `AdminUser` DROP COLUMN `notificationsSeenAt`;
