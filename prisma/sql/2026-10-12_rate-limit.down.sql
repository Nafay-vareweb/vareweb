-- Rollback for 2026-10-12_rate-limit.up.sql. The table only holds
-- short-lived counters, so dropping it loses nothing of value.
DROP TABLE IF EXISTS `RateLimit`;
