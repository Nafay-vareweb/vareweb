-- Additive: dashboard-managed blog redirects (see BlogRedirect in
-- prisma/schema.prisma, consulted by src/app/blog/[slug]/page.tsx). New
-- table only, so code deployed before this change keeps working. Apply with
-- `prisma db execute --file prisma/sql/2026-11-02_blog-redirects.up.sql`
-- (or `npm run db:push`).

-- CreateTable
CREATE TABLE `BlogRedirect` (
    `id` VARCHAR(191) NOT NULL,
    `fromSlug` VARCHAR(191) NOT NULL,
    `toUrl` VARCHAR(2048) NOT NULL,
    `createdBy` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `BlogRedirect_fromSlug_key`(`fromSlug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
