import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SignJWT, jwtVerify } from 'jose';
import { ARCADE_SHIPS, RUN_LIMITS, VICTORY_WAVE, WAVES_PER_SECTOR, cleanInitials, initialsProblem, runProblem } from '@/lib/arcade';
import { issueRunToken, readRunToken } from '@/lib/server/arcadeToken';
import { SHIPS, VICTORY_WAVE as GAME_VICTORY_WAVE, WAVES_PER_SECTOR as GAME_WAVES_PER_SECTOR } from '@/components/gaming/game/loadout';

const SECRET = 'test-secret-for-arcade-tokens-only';
process.env.JWT_SECRET = SECRET;

// ── The rules match the game ────────────────────────────────────────

test('leaderboard rules use the game’s own ships and wave counts', () => {
  assert.deepEqual([...ARCADE_SHIPS].sort(), SHIPS.map((s) => s.id).sort());
  assert.equal(WAVES_PER_SECTOR, GAME_WAVES_PER_SECTOR);
  assert.equal(VICTORY_WAVE, GAME_VICTORY_WAVE);
});

// ── Initials ────────────────────────────────────────────────────────

test('initials are tidied to three letters or digits', () => {
  assert.equal(cleanInitials(' a.b-c d '), 'ABC');
  assert.equal(cleanInitials('zx9q'), 'ZX9');
  assert.equal(cleanInitials('✨'), '');
});

test('ordinary initials are accepted', () => {
  for (const name of ['A', 'AB', 'ABC', 'R2D', '007', 'JOE', 'SAM', 'ACE']) assert.equal(initialsProblem(name), null, name);
});

test('empty or malformed initials are refused', () => {
  for (const name of ['', 'ABCD', 'ab', 'A B', 'É']) assert.notEqual(initialsProblem(name), null, JSON.stringify(name));
});

test('obscene initials are refused, including digit look-alikes', () => {
  for (const name of ['ASS', 'A55', 'KKK', 'FUK', 'F4G', '5EX', 'N1G', 'C0K']) assert.notEqual(initialsProblem(name), null, name);
});

// ── Plausibility ────────────────────────────────────────────────────

// A strong but real run: 9 minutes, wave 12 sealed, a few hundred thousand points.
const realRun = { score: 412_350, wave: 12, kills: 640, seconds: 520, won: true };

test('a real run passes', () => {
  assert.equal(runProblem(realRun, 545), null);
  assert.equal(runProblem({ score: 2_300, wave: 1, kills: 21, seconds: 40, won: false }, 42), null);
});

test('posting moments after the run started is refused', () => {
  assert.notEqual(runProblem({ score: 500, wave: 1, kills: 5, seconds: 3, won: false }, 3), null);
});

test('more waves than the time allows is refused', () => {
  assert.match(runProblem({ ...realRun, won: false, wave: 30 }, 300) ?? '', /waves/);
});

test('a win before the final wave is refused', () => {
  assert.match(runProblem({ ...realRun, wave: VICTORY_WAVE - 1 }, 545) ?? '', /final wave/);
});

test('a score far beyond what the time allows is refused', () => {
  assert.match(runProblem({ ...realRun, score: 99_000_000 }, 545) ?? '', /points/);
  assert.match(runProblem({ score: 5_000_000, wave: 2, kills: 40, seconds: 60, won: false }, 60) ?? '', /points/);
});

test('more kills than the time allows is refused', () => {
  assert.match(runProblem({ ...realRun, kills: 50_000 }, 545) ?? '', /kills/);
});

test('a run clock well ahead of the server clock is refused', () => {
  assert.match(runProblem({ ...realRun, seconds: 2_000 }, 545) ?? '', /clock/);
});

test('the score ceiling fits in a MySQL INT column', () => {
  assert.ok(RUN_LIMITS.maxScore <= 2_147_483_647);
});

// ── Run tokens ──────────────────────────────────────────────────────

test('a run token reads back its id and start time', () => {
  const started = Date.UTC(2026, 11, 21, 12, 0, 0);
  const token = issueRunToken(started);
  assert.ok(token);
  const run = readRunToken(token);
  assert.ok(run);
  assert.match(run.id, /^[A-Za-z0-9_-]{16}$/);
  assert.equal(run.startedAt, started);
});

test('a run token fits the score API’s 80-character limit', () => {
  // The latest start time base 36 can encode in the token's 11 characters.
  assert.ok(issueRunToken(36 ** 11 - 1)!.length <= 80);
});

test('each run gets its own id', () => {
  const a = readRunToken(issueRunToken()!);
  const b = readRunToken(issueRunToken()!);
  assert.notEqual(a?.id, b?.id);
});

test('a token with a changed start time or signature is refused', () => {
  const token = issueRunToken(Date.now())!;
  const [id, time, sig] = token.split('.');
  const earlier = (parseInt(time, 36) - 3_600_000).toString(36);
  assert.equal(readRunToken(`${id}.${earlier}.${sig}`), null);
  assert.equal(readRunToken(`${id}.${time}.${sig[0] === 'A' ? 'B' : 'A'}${sig.slice(1)}`), null);
  assert.equal(readRunToken(`${id}.${time}`), null);
  assert.equal(readRunToken(`${token}.extra`), null);
  assert.equal(readRunToken(''), null);
});

test('a token signed with another secret is refused', () => {
  const token = issueRunToken()!;
  process.env.JWT_SECRET = 'some-other-secret';
  try {
    assert.equal(readRunToken(token), null);
  } finally {
    process.env.JWT_SECRET = SECRET;
  }
});

test('run tokens and session JWTs can never stand in for each other', async () => {
  const key = new TextEncoder().encode(SECRET);
  const jwt = await new SignJWT({ role: 'ADMIN' }).setProtectedHeader({ alg: 'HS256' }).sign(key);
  assert.equal(readRunToken(jwt), null);
  await assert.rejects(jwtVerify(issueRunToken()!, key));
});

test('without a secret the board is offline rather than unsigned', () => {
  delete process.env.JWT_SECRET;
  try {
    assert.equal(issueRunToken(), null);
  } finally {
    process.env.JWT_SECRET = SECRET;
  }
});
