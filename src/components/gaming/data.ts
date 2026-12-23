// Content for the /services/game-development page. Everything here is taken from the studio's
// own showreel (GAMING_MEDIA.reel): chapter times were measured from the
// reel's title cards, and the copy only describes what the footage shows.

import { GAMING_MEDIA } from './media';

export const REEL_SRC = GAMING_MEDIA.reel;
/** Where the reel's "Portfolio reel" intro ends and its "Thank you" outro starts. */
export const REEL_LOOP_START = 3.3;
export const REEL_LOOP_END = 171.3;

/** Fired on window to make the reel theater jump to a moment and scroll into view. */
export const REEL_EVENT = 'gx:reel';
export type ReelEventDetail = { time: number };

export function watchInReel(time: number) {
  window.dispatchEvent(new CustomEvent<ReelEventDetail>(REEL_EVENT, { detail: { time } }));
}

export type GameProject = {
  id: string;
  index: string;
  title: string;
  genre: string;
  /** One-line pitch shown with the chapter. */
  tagline: string;
  /** Chapter range in the reel, in seconds (starts on the project's title card). */
  start: number;
  end: number;
  /** A gameplay-only stretch of the chapter, looped in the split wall. */
  preview: [number, number];
  poster: string;
  highlights: string[];
  tags: string[];
};

export const PROJECTS: GameProject[] = [
  {
    id: 'wahm',
    index: '01',
    title: 'WAHM',
    genre: 'Stealth action adventure',
    tagline: 'Before the poem made him a legend, he was a thief.',
    start: 3.3,
    end: 35.6,
    preview: [17.4, 23.6],
    poster: GAMING_MEDIA.posters.wahm,
    highlights: [
      'Third-person traversal: sprint, vault, mantle and climb',
      'A crowd-dense market district to disappear into',
      'Rooftop runs and a desert-city escape',
    ],
    tags: ['Third-person', 'Traversal', 'In-engine proof of concept'],
  },
  {
    id: 'ggc',
    index: '02',
    title: 'GGC',
    genre: 'First-person action',
    tagline: 'Vintage cars, old-money interiors and gunfights across a sun-bleached city.',
    start: 35.6,
    end: 61.9,
    preview: [44.2, 50.2],
    poster: GAMING_MEDIA.posters.ggc,
    highlights: [
      'Cinematic character close-ups and cutscenes',
      'Drivable classic cars on open city streets',
      'First-person gunplay through mansion interiors',
    ],
    tags: ['First-person', 'Driving', 'Cinematics'],
  },
  {
    id: 'apes-planet',
    index: '03',
    title: 'APES PLANET',
    genre: 'Action fighting & adventure',
    tagline: 'One-on-one brawls, jungle temple runs and a dragon waiting in the lava.',
    start: 61.9,
    end: 87.2,
    preview: [64.6, 71.4],
    poster: GAMING_MEDIA.posters.apesPlanet,
    highlights: [
      'Versus fighting with health, special meters and combos',
      'Third-person runs through ruined jungle temples',
      'A lava-arena boss fight against a dragon',
    ],
    tags: ['Fighting', 'Boss fights', 'Adventure'],
  },
  {
    id: 'crazy-battle',
    index: '04',
    title: 'CRAZY BATTLE',
    genre: 'Arcade toy-car combat',
    tagline: 'Toy cars, tabletop arenas and very real explosions.',
    start: 87.2,
    end: 94.4,
    preview: [90.2, 94.2],
    poster: GAMING_MEDIA.posters.crazyBattle,
    highlights: [
      'Pocket-sized cars battling across giant everyday arenas',
      'Arcade handling built for instant pick-up-and-play',
      'Big, punchy explosion effects',
    ],
    tags: ['Arcade', 'Vehicles', 'Party'],
  },
  {
    id: 'bee-games',
    index: '05',
    title: 'BEE GAMES',
    genre: 'Casino & multiplayer mini-games',
    tagline: 'Head-to-head mini-games with real stakes and live chat.',
    start: 94.4,
    end: 116.7,
    preview: [109.6, 116.2],
    poster: GAMING_MEDIA.posters.beeGames,
    highlights: [
      'Player-vs-player Rock, Paper, Scissors rounds',
      'Connect 4 "Lucky Pot" with in-game chat',
      'Turn timers, scoreboards and match flow',
    ],
    tags: ['Multiplayer', 'Casual', 'Casino'],
  },
  {
    id: 'kingdomland',
    index: '06',
    title: 'KINGDOMLAND',
    genre: 'Real-estate metaverse',
    tagline: 'Walk a 3D Riyadh built on the real road network, then buy a piece of it.',
    start: 116.7,
    end: 171.3,
    preview: [147.2, 157.6],
    poster: GAMING_MEDIA.posters.kingdomland,
    highlights: [
      'A 3D Riyadh on the real road network, with live traffic and NPCs',
      'Buy, sell, auction and rent real plots, then build on them',
      '16 features in the investor demo, from treasure hunts to basketball',
    ],
    tags: ['Mobile', 'Metaverse', 'Live economy'],
  },
];

export const GENRES = [
  'Action Adventure',
  'First-Person',
  'Fighting',
  'Arcade',
  'Casino',
  'Multiplayer',
  'Metaverse',
  'Mobile',
  'Boss Battles',
  'Open City',
  'Mini-Games',
  'WebGL',
];

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}
