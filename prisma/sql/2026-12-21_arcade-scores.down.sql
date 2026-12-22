-- Rollback for 2026-12-21_arcade-scores.up.sql. Drops every posted Rift Runner
-- score. The arcade falls back to scores saved on each player's device.
DROP TABLE `ArcadeScore`;
