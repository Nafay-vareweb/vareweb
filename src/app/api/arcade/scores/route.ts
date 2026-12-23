import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { withErrorHandling } from '@/lib/server/apiHandler';
import { noStoreJson, readJsonBody } from '@/lib/server/http';
import { clientKey, rateLimit, tooManyRequests } from '@/lib/server/rateLimit';
import { readRunToken } from '@/lib/server/arcadeToken';
import { ARCADE_POST_RULE, getBoards, postRun } from '@/lib/server/arcade';
import { ARCADE_SHIPS, RUN_LIMITS, cleanInitials, initialsProblem, runProblem } from '@/lib/arcade';

// Public: Rift Runner's global leaderboard on /services/game-development. GET is polled by every
// visitor watching the arcade and is answered from a short in-memory cache
// (src/lib/server/arcade.ts). POST adds a run, which must carry the token the
// run was started with (/api/arcade/run) and add up for the time it took.

const OFFLINE = 'The leaderboard is offline right now.';

export async function GET() {
  const boards = await getBoards();
  // A board that is down is a state the arcade shows ("offline"), not an
  // error, so this answers 200: every visitor polls it, and a 5xx would put
  // an error in each one's console every few seconds until it is back.
  if (!boards) return noStoreJson({ ok: false, offline: true, error: OFFLINE });
  return noStoreJson({ ok: true, ...boards });
}

const runSchema = z.object({
  // id (16) + start time (≤ 11) + HMAC-SHA256 in base64url (43) + 2 dots.
  token: z.string().max(80),
  name: z.string().max(12),
  score: z.number().int().min(1).max(RUN_LIMITS.maxScore),
  wave: z.number().int().min(1).max(RUN_LIMITS.maxWave),
  kills: z.number().int().min(0).max(1_000_000),
  seconds: z.number().min(0).max(RUN_LIMITS.maxAgeSeconds),
  ship: z.enum(ARCADE_SHIPS),
  won: z.boolean(),
});

export const POST = withErrorHandling(async (req: NextRequest) => {
  const read = await readJsonBody(req, 2048);
  if (!read.ok) return noStoreJson({ ok: false, error: read.error }, { status: read.status });
  const parsed = runSchema.safeParse(read.data);
  if (!parsed.success) return noStoreJson({ ok: false, error: 'That score couldn’t be read.' }, { status: 400 });
  const { token, ...run } = parsed.data;

  const name = cleanInitials(run.name);
  const nameProblem = initialsProblem(name);
  if (nameProblem) return noStoreJson({ ok: false, error: nameProblem, field: 'name' }, { status: 400 });

  const started = readRunToken(token);
  if (!started) return noStoreJson({ ok: false, error: 'This run can’t be posted. Start a new run to get on the board.' }, { status: 400 });
  const elapsed = (Date.now() - started.startedAt) / 1000;
  if (elapsed > RUN_LIMITS.maxAgeSeconds) {
    return noStoreJson({ ok: false, error: 'This run is too old to post. Start a new one to get on the board.' }, { status: 400 });
  }
  const problem = runProblem(run, elapsed);
  if (problem) {
    console.warn(`[arcade] refused a score of ${run.score} at wave ${run.wave} after ${Math.round(elapsed)}s: ${problem}`);
    return noStoreJson({ ok: false, error: 'This score doesn’t add up, so it wasn’t posted.' }, { status: 422 });
  }

  const ip = clientKey(req);
  if (ip) {
    const limit = await rateLimit(ARCADE_POST_RULE, ip);
    if (!limit.allowed) return tooManyRequests(limit, 'That’s a lot of scores at once. Try again in a few minutes.');
  }

  let placed: Awaited<ReturnType<typeof postRun>>;
  try {
    placed = await postRun(started.id, { ...run, name });
  } catch (err) {
    console.error('[arcade] could not save a score:', err);
    return noStoreJson({ ok: false, error: OFFLINE }, { status: 503 });
  }
  return noStoreJson({ ok: true, id: started.id, ...placed, boards: await getBoards() });
});
