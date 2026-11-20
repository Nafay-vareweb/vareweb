-- Rollback for 2026-11-20_redirects-any-page.up.sql. Redirects that are not on a
-- /blogs/<slug> URL cannot be expressed as a bare slug, so they are deleted.
-- Roll the application code back first.

DELETE FROM `BlogRedirect` WHERE `fromPath` NOT REGEXP '^/blogs/[^/]+$';

ALTER TABLE `BlogRedirect` DROP INDEX `BlogRedirect_fromPath_key`;

UPDATE `BlogRedirect` SET `fromPath` = SUBSTRING(`fromPath`, 8);

ALTER TABLE `BlogRedirect` CHANGE COLUMN `fromPath` `fromSlug` VARCHAR(191) NOT NULL;

CREATE UNIQUE INDEX `BlogRedirect_fromSlug_key` ON `BlogRedirect`(`fromSlug`);
