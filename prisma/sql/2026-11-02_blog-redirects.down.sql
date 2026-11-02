-- Rollback for 2026-11-02_blog-redirects.up.sql. Drops every saved blog
-- redirect (old URLs will 404 again). Roll the application code back first.
DROP TABLE `BlogRedirect`;
