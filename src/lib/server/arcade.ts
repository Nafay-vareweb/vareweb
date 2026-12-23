import { Prisma } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';
import type { RateLimitRule } from '@/lib/server/rateLimit';
import { BOARD_SIZE, RECENT_SIZE, WEEK_MS, type ArcadeShip, type BoardEntry, type Boards } from '@/lib/arcade';

// Rift Runner's global leaderboard (the arcade on /services/game-development), kept in the
// ArcadeScore table. Every visitor watching the arcade polls it, so a read is
// cached in memory for a few seconds and a failure (for example, before the
// table has been created) is remembered for a while: the database sees a few
// queries a minute however many people are watching, and the queries run one
// after another on a single connection, since the host caps new database
// connections per hour.

const FRESH_MS = 10_000;
const RETRY_MS = 30_000;

/** Scores posted from one IP address. */
export const ARCADE_POST_RULE: RateLimitRule = { scope: 'arcade:score:ip', limit: 20, windowMs: 10 * 60_000 };

export type RunEntry = { name: string; score: number; wave: number; kills: number; seconds: number; ship: ArcadeShip; won: boolean };

type Row = { id: string; name: string; score: unknown; wave: unknown; ship: string; won: unknown; updatedAt: Date | string };

const COLUMNS = Prisma.sql`id, name, score, wave, ship, won, updatedAt`;
const BOARD_LIMIT = Prisma.raw(`LIMIT ${BOARD_SIZE}`);
const RECENT_LIMIT = Prisma.raw(`LIMIT ${RECENT_SIZE}`);

// Raw queries hand back MySQL's types as the driver sees them (BIGINT counts,
// TINYINT booleans), so every value is normalized here.
const toEntry = (r: Row): BoardEntry => ({
  id: r.id,
  name: r.name,
  score: Number(r.score),
  wave: Number(r.wave),
  ship: r.ship as ArcadeShip,
  won: Number(r.won) > 0,
  at: new Date(r.updatedAt).toISOString(),
});

async function count(where: Prisma.Sql = Prisma.empty): Promise<number> {
  const [row] = await prisma.$queryRaw<{ n: unknown }[]>`SELECT COUNT(*) AS n FROM ArcadeScore ${where}`;
  return Number(row?.n ?? 0);
}

async function readBoards(): Promise<Boards> {
  const now = new Date();
  const since = new Date(now.getTime() - WEEK_MS);
  const all = await prisma.$queryRaw<Row[]>`SELECT ${COLUMNS} FROM ArcadeScore ORDER BY score DESC, updatedAt ASC ${BOARD_LIMIT}`;
  const week = await prisma.$queryRaw<Row[]>`SELECT ${COLUMNS} FROM ArcadeScore WHERE updatedAt >= ${since} ORDER BY score DESC, updatedAt ASC ${BOARD_LIMIT}`;
  const recent = await prisma.$queryRaw<Row[]>`SELECT ${COLUMNS} FROM ArcadeScore ORDER BY updatedAt DESC ${RECENT_LIMIT}`;
  const total = await count();
  return { all: all.map(toEntry), week: week.map(toEntry), recent: recent.map(toEntry), total, at: now.toISOString() };
}

let cached: { boards: Boards; until: number } | null = null;
let failedUntil = 0;
let loading: Promise<Boards | null> | null = null;

/** The current boards, or null while the leaderboard is unavailable. */
export function getBoards(): Promise<Boards | null> {
  const now = Date.now();
  if (cached && cached.until > now) return Promise.resolve(cached.boards);
  if (failedUntil > now) return Promise.resolve(null);
  loading ??= readBoards()
    .then((boards) => {
      cached = { boards, until: Date.now() + FRESH_MS };
      return boards;
    })
    .catch((err) => {
      console.error('[arcade] leaderboard unavailable:', err);
      failedUntil = Date.now() + RETRY_MS;
      return null;
    })
    .finally(() => {
      loading = null;
    });
  return loading;
}

/** Saves a run's score and says where it ranks. A run already on the board only ever moves up. */
export async function postRun(id: string, run: RunEntry): Promise<{ score: number; rank: number; total: number }> {
  const now = new Date();
  const won = run.won ? 1 : 0;
  const seconds = Math.round(run.seconds);
  // One statement, so it is atomic: a new run inserts its row, and a run that
  // went on into endless mode replaces its entry only with a higher score.
  // MySQL applies the assignments left to right, each seeing the ones before
  // it, so `score` has to come last.
  await prisma.$executeRaw`
    INSERT INTO ArcadeScore (id, name, score, wave, kills, ship, won, seconds, createdAt, updatedAt)
    VALUES (${id}, ${run.name}, ${run.score}, ${run.wave}, ${run.kills}, ${run.ship}, ${won}, ${seconds}, ${now}, ${now})
    ON DUPLICATE KEY UPDATE
      name = IF(${run.score} > score, ${run.name}, name),
      wave = IF(${run.score} > score, ${run.wave}, wave),
      kills = IF(${run.score} > score, ${run.kills}, kills),
      ship = IF(${run.score} > score, ${run.ship}, ship),
      seconds = IF(${run.score} > score, ${seconds}, seconds),
      updatedAt = IF(${run.score} > score, ${now}, updatedAt),
      won = GREATEST(won, ${won}),
      score = GREATEST(score, ${run.score})`;
  cached = null;
  failedUntil = 0;
  const [row] = await prisma.$queryRaw<{ score: unknown }[]>`SELECT score FROM ArcadeScore WHERE id = ${id}`;
  const score = Number(row?.score ?? run.score);
  const above = await count(Prisma.sql`WHERE score > ${score}`);
  const total = await count();
  return { score, rank: above + 1, total };
}
