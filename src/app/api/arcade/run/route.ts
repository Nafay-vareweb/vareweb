import { noStoreJson } from '@/lib/server/http';
import { issueRunToken } from '@/lib/server/arcadeToken';

// Public: starts a Rift Runner run on /services/game-development. The signed token records when
// the run began; the score API reads it back when the run is posted. Nothing
// is stored, so there is nothing here to rate-limit.
export async function POST() {
  const token = issueRunToken();
  if (!token) return noStoreJson({ ok: false, error: 'The leaderboard is offline right now.' }, { status: 503 });
  return noStoreJson({ ok: true, token });
}
