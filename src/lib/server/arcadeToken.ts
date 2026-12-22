import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

// Run tokens for the Rift Runner leaderboard. When a run starts the server
// signs a random run id and the start time; when the run is posted, the score
// API reads them back to check the score could have been played in the time
// since, and a run that goes on into endless mode updates its own entry.
//
// Deliberately not a JWT, and signed with a key derived for this use only:
// the site's session tokens are JWTs signed with JWT_SECRET itself, and a run
// token must never be accepted as one of them.

const RUN_ID = /^[A-Za-z0-9_-]{16}$/;
const TIME = /^[0-9a-z]{1,11}$/;

function key(): Buffer | null {
  const secret = process.env.JWT_SECRET;
  return secret ? createHmac('sha256', secret).update('vareweb/arcade-run-token/v1').digest() : null;
}

const sign = (k: Buffer, payload: string) => createHmac('sha256', k).update(payload).digest();

/** A token for a run starting now, or null when the server has no secret to sign with. */
export function issueRunToken(now = Date.now()): string | null {
  const k = key();
  if (!k) return null;
  const payload = `${randomBytes(12).toString('base64url')}.${now.toString(36)}`;
  return `${payload}.${sign(k, payload).toString('base64url')}`;
}

/** The run a token was issued for, or null if it is malformed or not signed by this server. */
export function readRunToken(token: string): { id: string; startedAt: number } | null {
  const k = key();
  if (!k) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [id, time, sig] = parts;
  if (!RUN_ID.test(id) || !TIME.test(time)) return null;
  const expected = sign(k, `${id}.${time}`);
  const given = Buffer.from(sig, 'base64url');
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return { id, startedAt: parseInt(time, 36) };
}
