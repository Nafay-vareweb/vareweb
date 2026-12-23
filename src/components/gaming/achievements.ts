// Page achievements: small rewards for exploring the /services/game-development page. Unlocks are kept
// in localStorage and announced with a window event that the toast layer listens to.

export type AchievementId =
  | 'portal'
  | 'director'
  | 'legends'
  | 'runner'
  | 'warden'
  | 'ranked'
  | 'campaign'
  | 'designer'
  | 'explorer';

export type Achievement = { id: AchievementId; title: string; desc: string; xp: number };

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'portal', title: 'Through the Rift', desc: 'Step through the portal in the hero.', xp: 50 },
  { id: 'director', title: "Director's Cut", desc: 'Jump to a chapter in the showreel.', xp: 50 },
  { id: 'legends', title: 'Hall of Famer', desc: 'Read the story of five legends.', xp: 100 },
  { id: 'runner', title: 'Rift Runner', desc: 'Launch a run in the arcade.', xp: 50 },
  { id: 'warden', title: 'Warden Down', desc: 'Defeat a sector boss in Rift Runner.', xp: 250 },
  { id: 'ranked', title: 'On the Board', desc: 'Post a score to the live leaderboard.', xp: 100 },
  { id: 'campaign', title: 'Campaign Planner', desc: 'Pick every stage on the campaign map yourself.', xp: 100 },
  { id: 'designer', title: 'Game Designer', desc: 'Forge a game brief in the builder.', xp: 150 },
  { id: 'explorer', title: 'Completionist', desc: 'Reach the end of the page.', xp: 50 },
];

export const TROPHY_EVENT = 'gx:trophy';
export type TrophyEventDetail = { id: AchievementId };

const KEY = 'vareweb-gx-trophies';
// Unlocks from this visit, so a toast never repeats even when storage is unavailable.
const session = new Set<AchievementId>();

export function getUnlocked(): Set<AchievementId> {
  if (typeof window === 'undefined') return new Set();
  let stored: AchievementId[] = [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) stored = (JSON.parse(raw) as AchievementId[]).filter((id) => ACHIEVEMENTS.some((a) => a.id === id));
  } catch {}
  return new Set([...stored, ...session]);
}

export function unlock(id: AchievementId) {
  if (typeof window === 'undefined') return;
  const have = getUnlocked();
  if (have.has(id)) return;
  session.add(id);
  have.add(id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...have]));
  } catch {
    // Storage can be unavailable (private mode); the toast still shows once per visit.
  }
  window.dispatchEvent(new CustomEvent<TrophyEventDetail>(TROPHY_EVENT, { detail: { id } }));
}

export function resetTrophies() {
  if (typeof window === 'undefined') return;
  session.clear();
  try {
    window.localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new CustomEvent(TROPHY_EVENT, { detail: { id: null } }));
}
