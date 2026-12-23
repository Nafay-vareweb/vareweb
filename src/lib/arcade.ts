// Rift Runner's global leaderboard (the arcade on /services/game-development): what the board
// looks like and what a posted score must pass. Shared by the game, for
// instant feedback, and by the score API, which makes the real check.

/** The ships a run can fly (SHIPS in src/components/gaming/game/loadout.ts). */
export const ARCADE_SHIPS = ['striker', 'phantom', 'bastion'] as const;
export type ArcadeShip = (typeof ARCADE_SHIPS)[number];

/** Same as WAVES_PER_SECTOR and VICTORY_WAVE in loadout.ts. */
export const WAVES_PER_SECTOR = 4;
export const VICTORY_WAVE = 12;

export type BoardEntry = {
  id: string;
  name: string;
  score: number;
  wave: number;
  ship: ArcadeShip;
  /** The run sealed the rift (cleared the final wave). */
  won: boolean;
  /** When the run was last posted, ISO 8601. */
  at: string;
};

export type Boards = {
  all: BoardEntry[];
  /** Best runs posted in the last 7 days. */
  week: BoardEntry[];
  /** The latest runs posted, newest first. */
  recent: BoardEntry[];
  /** Runs on the board in total. */
  total: number;
  /** Server time of this snapshot, ISO 8601. */
  at: string;
};

export const BOARD_SIZE = 10;
export const RECENT_SIZE = 4;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// ── Initials ────────────────────────────────────────────────────────

// Digits read as the letters they resemble, so "A55" is caught like "ASS".
const LOOKALIKES: Record<string, string> = { '0': 'O', '1': 'I', '3': 'E', '4': 'A', '5': 'S', '7': 'T', '8': 'B' };

// Three-letter slurs and obscenities that would otherwise sit on a public board.
const BLOCKED = new Set([
  'ASS', 'AZZ', 'BCH', 'CNT', 'COC', 'COK', 'CUM', 'CUN', 'DIC', 'DIK', 'FAG', 'FAP', 'FCK', 'FGT', 'FKN', 'FKU', 'FUC',
  'FUK', 'FUQ', 'FUX', 'HOE', 'JAP', 'JIZ', 'KKK', 'KNT', 'KYS', 'NGA', 'NGR', 'NIG', 'PRN', 'SEX', 'SHT', 'SLT', 'TIT',
  'TWT', 'VAG', 'WOP', 'WTF', 'XXX',
]);

/** Upper-cases and keeps the first three letters or digits. */
export function cleanInitials(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3);
}

/** Why these initials can't go on the board, or null if they can. Expects cleanInitials output. */
export function initialsProblem(name: string): string | null {
  if (!/^[A-Z0-9]{1,3}$/.test(name)) return 'Enter 1 to 3 letters or digits.';
  if (BLOCKED.has(name.replace(/[0-9]/g, (d) => LOOKALIKES[d] ?? d))) return 'Those initials aren’t allowed. Try different ones.';
  return null;
}

// ── Plausibility ────────────────────────────────────────────────────

// Generous ceilings taken from the game's rules (src/components/gaming/game/riftRunner.ts):
// a wave lasts at least 24 s of play plus a 2.2 s gap, a kill is worth at most
// 300 × 8 combo × 1.5 bounty, a Warden at most 60,000 and sealing the rift at
// most 75,000. An honest run stays far inside them; a forged one has to stay
// inside them too. The clock is the server's, from the run token.
export const RUN_LIMITS = {
  /** Seconds a run token stays valid after the run starts. */
  maxAgeSeconds: 12 * 60 * 60,
  minSeconds: 8,
  secondsPerWave: 20,
  pointsPerSecond: 16_000,
  pointsPerWarden: 60_000,
  victoryPoints: 80_000,
  killsPerSecond: 12,
  maxScore: 999_999_999,
  maxWave: 999,
} as const;

export type RunClaim = { score: number; wave: number; kills: number; seconds: number; won: boolean };

/** Why a run could not have been played in `elapsed` seconds, or null if it could. */
export function runProblem(run: RunClaim, elapsed: number): string | null {
  const L = RUN_LIMITS;
  if (elapsed < L.minSeconds) return 'posted too soon after the run started';
  if (run.wave > 1 + Math.floor(elapsed / L.secondsPerWave)) return 'more waves than the time allows';
  if (run.won && run.wave < VICTORY_WAVE) return 'won before the final wave';
  const wardens = Math.ceil(run.wave / WAVES_PER_SECTOR);
  if (run.score > elapsed * L.pointsPerSecond + wardens * L.pointsPerWarden + L.victoryPoints) return 'more points than the time allows';
  if (run.kills > 10 + elapsed * L.killsPerSecond) return 'more kills than the time allows';
  if (run.seconds > elapsed + 30) return 'run clock ahead of the server clock';
  return null;
}
