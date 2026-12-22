// Ships, upgrades and sectors for RIFT RUNNER. Plain data with no three.js
// import, so the menus can show them before the 3D engine has loaded.

export type ShipId = 'striker' | 'phantom' | 'bastion';
export type Ship = {
  id: ShipId;
  name: string;
  role: string;
  trait: string;
  blurb: string;
  /** Maximum hull. */
  hull: number;
  /** How quickly the ship follows the stick or mouse. */
  agility: number;
  /** Volleys per second. */
  fireRate: number;
  /** Damage per shot. */
  damage: number;
  /** Multiplier on nova charge. */
  novaGain: number;
  /** Multiplier on how long power-ups last. */
  powerTime: number;
  color: number;
  css: string;
  /** 1 to 5, for the select screen. */
  stats: { firepower: number; speed: number; armor: number };
};

export const SHIPS: Ship[] = [
  {
    id: 'striker',
    name: 'Striker',
    role: 'All-rounder',
    trait: 'Power-ups last 50% longer',
    blurb: 'Twin cannons and steady handling. The ship to learn the rift in.',
    hull: 100,
    agility: 9,
    fireRate: 8.5,
    damage: 1,
    novaGain: 1,
    powerTime: 1.5,
    color: 0xc000ff,
    css: '#c000ff',
    stats: { firepower: 3, speed: 3, armor: 3 },
  },
  {
    id: 'phantom',
    name: 'Phantom',
    role: 'Interceptor',
    trait: 'Nova charges 35% faster',
    blurb: 'The fastest frame in the fleet, with rapid cannons and thin armour. Dodge everything.',
    hull: 70,
    agility: 13,
    fireRate: 10.5,
    damage: 1,
    novaGain: 1.35,
    powerTime: 1,
    color: 0xff4fd8,
    css: '#ff4fd8',
    stats: { firepower: 4, speed: 5, armor: 1 },
  },
  {
    id: 'bastion',
    name: 'Bastion',
    role: 'Heavy gunship',
    trait: 'Every shot hits twice as hard',
    blurb: 'Slow to turn and built like a vault. Heavy rounds crack crystals in one volley.',
    hull: 150,
    agility: 6.2,
    fireRate: 4.6,
    damage: 2,
    novaGain: 0.9,
    powerTime: 1,
    color: 0xe2c6ff,
    css: '#e2c6ff',
    stats: { firepower: 5, speed: 2, armor: 5 },
  },
];

export type PerkId =
  | 'overclock'
  | 'heavy'
  | 'pierce'
  | 'fan'
  | 'seeker'
  | 'plating'
  | 'nanites'
  | 'shield'
  | 'capacitor'
  | 'combo'
  | 'bounty'
  | 'fuse'
  | 'magnet';

export type Perk = { id: PerkId; name: string; max: number; kind: 'offense' | 'defense' | 'utility'; desc: (nextLevel: number) => string };

export const PERKS: Perk[] = [
  { id: 'overclock', name: 'Overclock', max: 3, kind: 'offense', desc: () => 'Cannons fire 18% faster.' },
  { id: 'heavy', name: 'Heavy rounds', max: 2, kind: 'offense', desc: () => 'Every shot deals +1 damage.' },
  { id: 'pierce', name: 'Piercing rounds', max: 2, kind: 'offense', desc: (l) => `Shots punch through ${l === 1 ? 'one enemy' : 'two enemies'}.` },
  { id: 'fan', name: 'Side cannons', max: 2, kind: 'offense', desc: (l) => (l === 1 ? 'Adds two angled cannons.' : 'Adds a second, wider pair.') },
  { id: 'seeker', name: 'Seeker missiles', max: 3, kind: 'offense', desc: (l) => (l === 1 ? 'Launches homing missiles at the nearest target.' : 'Missiles launch faster.') },
  { id: 'plating', name: 'Reinforced plating', max: 3, kind: 'defense', desc: () => '+25 maximum hull and a full repair.' },
  { id: 'nanites', name: 'Nanite repair', max: 2, kind: 'defense', desc: () => 'Slowly repairs the hull over time.' },
  { id: 'shield', name: 'Deflector', max: 2, kind: 'defense', desc: (l) => (l === 1 ? 'A shield absorbs one hit, then recharges.' : 'The shield recharges much faster.') },
  { id: 'capacitor', name: 'Nova capacitor', max: 2, kind: 'utility', desc: () => 'Nova charges 40% faster.' },
  { id: 'combo', name: 'Combo keeper', max: 1, kind: 'utility', desc: () => 'Combos last longer, and a hit only halves them.' },
  { id: 'bounty', name: 'Bounty hunter', max: 2, kind: 'utility', desc: () => '+25% score from everything.' },
  { id: 'fuse', name: 'Long fuse', max: 2, kind: 'utility', desc: () => 'Power-ups last 5 seconds longer.' },
  { id: 'magnet', name: 'Tractor beam', max: 1, kind: 'utility', desc: () => 'Pickups fly to you from afar and drop more often.' },
];

export const PERK_BY_ID = Object.fromEntries(PERKS.map((p) => [p.id, p])) as Record<PerkId, Perk>;

/** A sector is four waves: three waves, then the Warden. */
export const WAVES_PER_SECTOR = 4;
export const SECTORS = [
  { name: 'Violet Rift', css: '#a020f0' },
  { name: 'Magenta Storm', css: '#ff2fb5' },
  { name: 'Ultraviolet Core', css: '#6a7bff' },
];
/** Clearing the third sector's Warden seals the rift. */
export const VICTORY_WAVE = SECTORS.length * WAVES_PER_SECTOR;

export const sectorOf = (wave: number) => Math.floor((wave - 1) / WAVES_PER_SECTOR);
