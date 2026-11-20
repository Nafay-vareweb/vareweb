-- Redirects now apply to any page on the site, not only /blogs/<slug>: the
-- old-URL column holds a full site path instead of a bare blog slug (see
-- BlogRedirect in prisma/schema.prisma, applied by src/proxy.ts).
-- Existing rows are converted in place ("old-post" -> "/blogs/old-post"), so
-- nothing already configured is lost. Run it once, BEFORE (or together with)
-- deploying the matching code, with
-- `prisma db execute --file prisma/sql/2026-11-20_redirects-any-page.up.sql`.

ALTER TABLE `BlogRedirect` DROP INDEX `BlogRedirect_fromSlug_key`;

ALTER TABLE `BlogRedirect` CHANGE COLUMN `fromSlug` `fromPath` VARCHAR(191) NOT NULL;

UPDATE `BlogRedirect` SET `fromPath` = CONCAT('/blogs/', `fromPath`) WHERE `fromPath` NOT LIKE '/%';

CREATE UNIQUE INDEX `BlogRedirect_fromPath_key` ON `BlogRedirect`(`fromPath`);
