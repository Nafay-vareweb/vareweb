// The /services/game-development hero world. An original voxel scene laid out like the reference shot:
// a hooded builder and a fox stand on a grass hill above a lava pool, facing a huge
// riftstone portal. Through the portal you see a second world: a floating castle at
// sunset. Scrolling pushes the camera past the builder and through the portal.
// Every texture is painted here in code and every model is built from boxes, so
// nothing is downloaded. The site theme picks day (light) or night (dark).

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

export type WorldTheme = 'light' | 'dark';

export type VoxelWorld = {
  setProgress(p: number): void;
  setPointer(x: number, y: number): void;
  setTheme(theme: WorldTheme, instant?: boolean): void;
  resize(width: number, height: number): void;
  start(): void;
  stop(): void;
  dispose(): void;
  /** Resolves once the first frame has been drawn. */
  ready: Promise<void>;
};

// ------------------------------------------------------------------ noise helpers
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash3(x: number, y: number, z: number, seed = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647) ^ Math.imul(seed + 1, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function noise2(x: number, z: number, seed = 0) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = zf * zf * (3 - 2 * zf);
  const a = hash3(xi, 0, zi, seed);
  const b = hash3(xi + 1, 0, zi, seed);
  const c = hash3(xi, 0, zi + 1, seed);
  const d = hash3(xi + 1, 0, zi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// ------------------------------------------------------------------ texture atlas
// 16 px tiles with a 2 px extruded gutter, so mipmaps do not bleed between tiles.
const TILE = 16;
const PAD = 2;
const STRIDE = TILE + PAD * 2;
const COLS = 12;
const ATLAS = 256;

const T = {
  grassTop: 0, grassSide: 1, dirt: 2, stone: 3, cobble: 4, rift: 5, crystal: 6, lava: 7,
  logSide: 8, logTop: 9, leaves: 10, sand: 11, brick: 12, darkBrick: 13, roof: 14, window: 15,
  moss: 16, flowerRed: 17, flowerYellow: 18, flowerPurple: 19, tuft: 20, vine: 21, glow: 22, gold: 23,
  snow: 24, path: 25,
} as const;
const TILE_COUNT = 26;
const EMISSIVE_TILES: number[] = [T.crystal, T.lava, T.window, T.glow];

type Painter = (x: number, y: number) => number; // 0xRRGGBB, or -1 for transparent

function makePainter(tile: number, r: () => number): Painter {
  const pick = (arr: number[]) => arr[Math.floor(r() * arr.length)];
  const G = [0x4a8a2e, 0x56993a, 0x5fa640, 0x69b04a, 0x51923a, 0x447f29];
  const D = [0x7a5233, 0x6c4829, 0x86603e, 0x5d3e24, 0x93694a];
  const S = [0x7f7f89, 0x74747e, 0x8a8a94, 0x6b6b74, 0x95959e];
  const grid = (cells: number) => {
    const g = Array.from({ length: cells * cells }, r);
    return (x: number, y: number) => {
      const fx = (x / TILE) * cells;
      const fy = (y / TILE) * cells;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const tx = fx - x0;
      const ty = fy - y0;
      const at = (i: number, j: number) => g[(((j % cells) + cells) % cells) * cells + (((i % cells) + cells) % cells)];
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const a = at(x0, y0);
      const b = at(x0 + 1, y0);
      const c = at(x0, y0 + 1);
      const d = at(x0 + 1, y0 + 1);
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  };
  switch (tile) {
    case T.grassTop:
      return () => (r() < 0.05 ? 0x3d7224 : r() < 0.05 ? 0x7cc257 : pick(G));
    case T.grassSide: {
      const drop = Array.from({ length: TILE }, () => (r() < 0.4 ? 1 : 0) + (r() < 0.2 ? 1 : 0));
      return (x, y) => {
        const depth = 3 + drop[x];
        if (y < depth) return y === depth - 1 && r() < 0.5 ? 0x3f7a27 : pick(G);
        return r() < 0.04 ? 0x9b9b9b : pick(D);
      };
    }
    case T.dirt:
    case T.path:
      return () => (r() < 0.04 ? 0x9b9b9b : tile === T.path ? pick([0x9a7a55, 0x8c6c48, 0xa6865f]) : pick(D));
    case T.stone: {
      const crack = new Set<number>();
      for (let k = 0; k < 2; k++) {
        let cx = Math.floor(r() * TILE);
        let cy = Math.floor(r() * TILE);
        for (let s = 0; s < 6; s++) {
          crack.add(cy * TILE + cx);
          cx = (cx + (r() < 0.5 ? 1 : 0) + TILE) % TILE;
          cy = (cy + (r() < 0.6 ? 1 : -1) + TILE) % TILE;
        }
      }
      return (x, y) => (crack.has(y * TILE + x) ? 0x5d5d66 : pick(S));
    }
    case T.cobble:
    case T.rift: {
      const pts = Array.from({ length: tile === T.cobble ? 7 : 5 }, () => [r() * TILE, r() * TILE, r()]);
      const pal = tile === T.cobble ? [0x8c8c96, 0x7a7a84, 0x9a9aa3, 0x6e6e78] : [0x150b24, 0x1a0e2c, 0x100719, 0x21133a];
      const edge = tile === T.cobble ? 0x4e4e57 : 0x0a0512;
      return (x, y) => {
        let d1 = 1e9;
        let d2 = 1e9;
        let best = 0;
        for (let i = 0; i < pts.length; i++) {
          let dx = Math.abs(x + 0.5 - pts[i][0]);
          let dy = Math.abs(y + 0.5 - pts[i][1]);
          dx = Math.min(dx, TILE - dx);
          dy = Math.min(dy, TILE - dy);
          const d = Math.hypot(dx, dy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            best = i;
          } else if (d < d2) d2 = d;
        }
        if (d2 - d1 < 1.1) return edge;
        if (tile === T.rift && r() < 0.035) return r() < 0.3 ? 0x8a4dff : 0x4b2a85;
        return pal[Math.floor(pts[best][2] * pal.length)];
      };
    }
    case T.crystal:
      return (x, y) => {
        const cx = Math.abs(x - 7.5);
        const cy = Math.abs(y - 7.5);
        const band = Math.floor((cx + cy) / 2.2);
        const pal = [0xf0d2ff, 0xc98bff, 0xa556ff, 0x8a35ef, 0x6a1fc9, 0x4b1599];
        if (r() < 0.05) return 0xffffff;
        return pal[Math.min(pal.length - 1, band)];
      };
    case T.lava: {
      const n = grid(4);
      const m = grid(8);
      return (x, y) => {
        const v = n(x, y) * 0.65 + m(x, y) * 0.35;
        const pal = [0x9e2a0a, 0xd8461a, 0xff6d1a, 0xff9d2a, 0xffd25c];
        return pal[Math.min(4, Math.floor(v * 5.2))];
      };
    }
    case T.logSide: {
      const cols = Array.from({ length: TILE }, () => pick([0x5b3d24, 0x4d331e, 0x664629, 0x553820]));
      return (x) => (x % 5 === 0 ? 0x3f2a18 : r() < 0.06 ? 0x3f2a18 : cols[x]);
    }
    case T.logTop:
      return (x, y) => {
        const d = Math.hypot(x - 7.5, y - 7.5);
        if (d > 6.6) return 0x4d331e;
        return Math.floor(d * 1.1) % 2 ? 0xa77b4c : 0x8f6640;
      };
    case T.leaves:
      return () => (r() < 0.2 ? -1 : pick([0x2f6b22, 0x3b7d2a, 0x468f32, 0x285c1c, 0x52a03a]));
    case T.sand:
      return () => pick([0xdcc590, 0xd3ba80, 0xe4d09f, 0xcdb174]);
    case T.brick:
    case T.darkBrick: {
      const light = tile === T.brick;
      const pal = light ? [0xd9d1e6, 0xc9bfda, 0xe6dff0, 0xd0c6e0] : [0x6d6380, 0x5f5572, 0x776c8a, 0x665c79];
      const mortar = light ? 0x9c90b3 : 0x463e57;
      return (x, y) => {
        const row = Math.floor(y / 4);
        const bx = (x + (row % 2) * 4) % 8;
        if (y % 4 === 3 || bx === 7) return mortar;
        const id = row * 4 + Math.floor((x + (row % 2) * 4) / 8);
        return pal[Math.floor(hash3(id, tile, 3) * pal.length)];
      };
    }
    case T.roof:
      return (x, y) => {
        if (y % 4 === 3) return 0x3d1477;
        const id = Math.floor(y / 4) * 8 + Math.floor((x + (Math.floor(y / 4) % 2) * 2) / 4);
        return [0x6a2fc0, 0x5a24a8, 0x7b3fd6, 0x6328b4][Math.floor(hash3(id, 7, 1) * 4)];
      };
    case T.window:
      return (x, y) => {
        if (x < 2 || x > 13 || y < 2 || y > 13) return 0x3a3048;
        if (x === 7 || x === 8 || y === 7 || y === 8) return 0x5a4636;
        return pick([0xffd27a, 0xffbd59, 0xffe3a3]);
      };
    case T.moss: {
      const n = grid(4);
      return (x, y) => (n(x, y) > 0.55 ? pick([0x4f7f2f, 0x5f9137, 0x456f28]) : pick(S));
    }
    case T.flowerRed:
    case T.flowerYellow:
    case T.flowerPurple: {
      const petal = tile === T.flowerRed ? [0xd8344a, 0xe8505f, 0xb82a3c] : tile === T.flowerYellow ? [0xffcf3a, 0xffe066, 0xf0b81f] : [0xb04dff, 0xc77dff, 0x9433e6];
      const center = tile === T.flowerPurple ? 0xf3e0ff : 0xffd35c;
      return (x, y) => {
        if ((x === 7 || x === 8) && y >= 7) return x === 7 ? 0x3f7f2a : 0x346b22;
        if ((x === 5 || x === 10) && y === 11) return 0x4f9437;
        const d = Math.hypot(x - 7.5, y - 4.5);
        if (d < 1.2) return center;
        if (d < 3.1) return pick(petal);
        return -1;
      };
    }
    case T.tuft: {
      const h = Array.from({ length: TILE }, () => (r() < 0.62 ? 4 + Math.floor(r() * 9) : 0));
      return (x, y) => (y >= TILE - h[x] ? pick([0x4f8f33, 0x5ea43f, 0x3f7a27, 0x6cb24a]) : -1);
    }
    case T.vine:
      return (x) => ((x === 3 || x === 8 || x === 12) && r() < 0.75 ? pick([0x2f6b22, 0x3b7d2a, 0x4c9133]) : r() < 0.06 ? 0x3b7d2a : -1);
    case T.glow:
      return () => (r() < 0.08 ? 0x8a5a20 : pick([0xffd27a, 0xf0b44f, 0xffe7a8, 0xffc861]));
    case T.gold:
      return () => pick([0xf4c542, 0xd9a520, 0xffe08a]);
    case T.snow:
      return () => pick([0xffffff, 0xf1f4ff, 0xe6ecfa]);
    default:
      return () => 0xff00ff;
  }
}

function buildAtlas() {
  const r = rng(20261221);
  const color = document.createElement('canvas');
  const emissive = document.createElement('canvas');
  color.width = color.height = emissive.width = emissive.height = ATLAS;
  const cImg = new ImageData(ATLAS, ATLAS);
  const eImg = new ImageData(ATLAS, ATLAS);
  for (let t = 0; t < TILE_COUNT; t++) {
    const paint = makePainter(t, r);
    const ox = (t % COLS) * STRIDE;
    const oy = Math.floor(t / COLS) * STRIDE;
    const px: number[] = new Array(TILE * TILE);
    for (let y = 0; y < TILE; y++) for (let x = 0; x < TILE; x++) px[y * TILE + x] = paint(x, y);
    const glows = EMISSIVE_TILES.includes(t);
    // Write the tile and its extruded gutter (edge pixels repeated outward).
    for (let y = -PAD; y < TILE + PAD; y++) {
      for (let x = -PAD; x < TILE + PAD; x++) {
        const sx = Math.min(TILE - 1, Math.max(0, x));
        const sy = Math.min(TILE - 1, Math.max(0, y));
        const v = px[sy * TILE + sx];
        const i = ((oy + PAD + y) * ATLAS + (ox + PAD + x)) * 4;
        if (v < 0) continue; // transparent stays 0,0,0,0
        cImg.data[i] = (v >> 16) & 255;
        cImg.data[i + 1] = (v >> 8) & 255;
        cImg.data[i + 2] = v & 255;
        cImg.data[i + 3] = 255;
        if (glows) {
          eImg.data[i] = (v >> 16) & 255;
          eImg.data[i + 1] = (v >> 8) & 255;
          eImg.data[i + 2] = v & 255;
        }
        eImg.data[i + 3] = 255;
      }
    }
  }
  color.getContext('2d')!.putImageData(cImg, 0, 0);
  emissive.getContext('2d')!.putImageData(eImg, 0, 0);

  // Water gets its own small repeating texture so it can scroll.
  const water = document.createElement('canvas');
  water.width = water.height = TILE;
  const wImg = new ImageData(TILE, TILE);
  for (let y = 0; y < TILE; y++) {
    for (let x = 0; x < TILE; x++) {
      const streak = (y + Math.floor(x / 4) * 5) % 8 === 0;
      const v = streak ? 0x8cc0ff : [0x2b62c9, 0x3270d6, 0x3a7ee8, 0x2557b8][Math.floor(r() * 4)];
      const i = (y * TILE + x) * 4;
      wImg.data[i] = (v >> 16) & 255;
      wImg.data[i + 1] = (v >> 8) & 255;
      wImg.data[i + 2] = v & 255;
      wImg.data[i + 3] = 255;
    }
  }
  water.getContext('2d')!.putImageData(wImg, 0, 0);
  return { color, emissive, water };
}

function tileUV(t: number): [number, number, number, number] {
  const col = t % COLS;
  const row = Math.floor(t / COLS);
  const x0 = (col * STRIDE + PAD) / ATLAS;
  const x1 = (col * STRIDE + PAD + TILE) / ATLAS;
  const yTop = 1 - (row * STRIDE + PAD) / ATLAS;
  const yBot = 1 - (row * STRIDE + PAD + TILE) / ATLAS;
  return [x0, yBot, x1, yTop];
}

// ------------------------------------------------------------------ blocks
const K = { solid: 0, glow: 1, lava: 2, leaves: 3, cross: 4, water: 5 } as const;
const B = {
  air: 0, grass: 1, dirt: 2, stone: 3, cobble: 4, rift: 5, crystal: 6, lava: 7, log: 8, leaves: 9,
  sand: 10, brick: 11, darkBrick: 12, roof: 13, window: 14, moss: 15, flowerRed: 16, flowerYellow: 17,
  flowerPurple: 18, tuft: 19, vine: 20, glow: 21, gold: 22, snow: 23, water: 24, path: 25,
} as const;
type BlockDef = { top: number; side: number; bottom: number; kind: number };
const BLOCKS: (BlockDef | null)[] = [
  null,
  { top: T.grassTop, side: T.grassSide, bottom: T.dirt, kind: K.solid },
  { top: T.dirt, side: T.dirt, bottom: T.dirt, kind: K.solid },
  { top: T.stone, side: T.stone, bottom: T.stone, kind: K.solid },
  { top: T.cobble, side: T.cobble, bottom: T.cobble, kind: K.solid },
  { top: T.rift, side: T.rift, bottom: T.rift, kind: K.solid },
  { top: T.crystal, side: T.crystal, bottom: T.crystal, kind: K.glow },
  { top: T.lava, side: T.lava, bottom: T.lava, kind: K.lava },
  { top: T.logTop, side: T.logSide, bottom: T.logTop, kind: K.solid },
  { top: T.leaves, side: T.leaves, bottom: T.leaves, kind: K.leaves },
  { top: T.sand, side: T.sand, bottom: T.sand, kind: K.solid },
  { top: T.brick, side: T.brick, bottom: T.brick, kind: K.solid },
  { top: T.darkBrick, side: T.darkBrick, bottom: T.darkBrick, kind: K.solid },
  { top: T.roof, side: T.roof, bottom: T.roof, kind: K.solid },
  { top: T.brick, side: T.window, bottom: T.brick, kind: K.glow },
  { top: T.moss, side: T.moss, bottom: T.moss, kind: K.solid },
  { top: T.flowerRed, side: T.flowerRed, bottom: T.flowerRed, kind: K.cross },
  { top: T.flowerYellow, side: T.flowerYellow, bottom: T.flowerYellow, kind: K.cross },
  { top: T.flowerPurple, side: T.flowerPurple, bottom: T.flowerPurple, kind: K.cross },
  { top: T.tuft, side: T.tuft, bottom: T.tuft, kind: K.cross },
  { top: T.vine, side: T.vine, bottom: T.vine, kind: K.cross },
  { top: T.glow, side: T.glow, bottom: T.glow, kind: K.glow },
  { top: T.gold, side: T.gold, bottom: T.gold, kind: K.solid },
  { top: T.snow, side: T.snow, bottom: T.stone, kind: K.solid },
  { top: 0, side: 0, bottom: 0, kind: K.water },
  { top: T.path, side: T.dirt, bottom: T.dirt, kind: K.solid },
];

class Grid {
  readonly data: Uint8Array;
  constructor(
    readonly x0: number,
    readonly y0: number,
    readonly z0: number,
    readonly sx: number,
    readonly sy: number,
    readonly sz: number,
  ) {
    this.data = new Uint8Array(sx * sy * sz);
  }
  has(x: number, y: number, z: number) {
    return x >= this.x0 && y >= this.y0 && z >= this.z0 && x < this.x0 + this.sx && y < this.y0 + this.sy && z < this.z0 + this.sz;
  }
  get(x: number, y: number, z: number) {
    return this.has(x, y, z) ? this.data[((x - this.x0) * this.sy + (y - this.y0)) * this.sz + (z - this.z0)] : 0;
  }
  set(x: number, y: number, z: number, b: number) {
    if (this.has(x, y, z)) this.data[((x - this.x0) * this.sy + (y - this.y0)) * this.sz + (z - this.z0)] = b;
  }
  fill(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, b: number) {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) this.set(x, y, z, b);
  }
  /** Highest non-air y in a column, or -Infinity. */
  top(x: number, z: number) {
    for (let y = this.y0 + this.sy - 1; y >= this.y0; y--) if (this.get(x, y, z)) return y;
    return -Infinity;
  }
}

// Faces: normal + corners (bottom-left, bottom-right, top-right, top-left seen from outside).
const FACES: { n: [number, number, number]; c: [number, number, number][]; tex: 'top' | 'side' | 'bottom' }[] = [
  { n: [1, 0, 0], c: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], tex: 'side' },
  { n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], tex: 'side' },
  { n: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], tex: 'top' },
  { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], tex: 'bottom' },
  { n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], tex: 'side' },
  { n: [0, 0, -1], c: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], tex: 'side' },
];
// Per face and corner: the two in-plane neighbour offsets used for ambient occlusion.
const AO_OFFSETS = FACES.map((f) =>
  f.c.map((corner) => {
    const axes = [0, 1, 2].filter((a) => f.n[a] === 0);
    const o1: [number, number, number] = [0, 0, 0];
    const o2: [number, number, number] = [0, 0, 0];
    o1[axes[0]] = corner[axes[0]] ? 1 : -1;
    o2[axes[1]] = corner[axes[1]] ? 1 : -1;
    return [o1, o2] as const;
  }),
);
const AO_LEVELS = [0.42, 0.62, 0.8, 1];

type Bucket = { pos: number[]; nor: number[]; uv: number[]; col: number[]; idx: number[] };
const newBucket = (): Bucket => ({ pos: [], nor: [], uv: [], col: [], idx: [] });

function bucketGeometry(b: Bucket) {
  if (!b.pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
  g.setIndex(b.idx);
  g.computeBoundingSphere();
  return g;
}

/** Turns a block grid into one geometry per render kind, with baked ambient occlusion. */
function meshGrid(g: Grid) {
  const buckets = [newBucket(), newBucket(), newBucket(), newBucket(), newBucket(), newBucket()];
  const kindOf = (b: number) => (b ? BLOCKS[b]!.kind : -1);
  const isOpaqueKind = (k: number) => k === K.solid || k === K.glow || k === K.lava;
  const occ = (x: number, y: number, z: number) => {
    const k = kindOf(g.get(x, y, z));
    return isOpaqueKind(k) || k === K.leaves ? 1 : 0;
  };
  const tint = new THREE.Color();
  for (let x = g.x0; x < g.x0 + g.sx; x++) {
    for (let y = g.y0; y < g.y0 + g.sy; y++) {
      for (let z = g.z0; z < g.z0 + g.sz; z++) {
        const id = g.get(x, y, z);
        if (!id) continue;
        const def = BLOCKS[id]!;
        const kind = def.kind;
        if (kind === K.cross) {
          const bk = buckets[K.cross];
          const [u0, v0, u1, v1] = tileUV(def.side);
          const h = id === B.vine ? 1 : 0.92;
          const quads: [number, number, number, number][] = [
            [0.12, 0.12, 0.88, 0.88],
            [0.88, 0.12, 0.12, 0.88],
          ];
          for (const [ax, az, bx, bz] of quads) {
            const base = bk.pos.length / 3;
            bk.pos.push(x + ax, y, z + az, x + bx, y, z + bz, x + bx, y + h, z + bz, x + ax, y + h, z + az);
            bk.nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
            bk.uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
            const s = 0.85 + hash3(x, y, z, 5) * 0.2;
            for (let k = 0; k < 4; k++) bk.col.push(s, s, s);
            bk.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
          }
          continue;
        }
        for (let f = 0; f < 6; f++) {
          const face = FACES[f];
          const nx = x + face.n[0];
          const ny = y + face.n[1];
          const nz = z + face.n[2];
          const nk = kindOf(g.get(nx, ny, nz));
          if (kind === K.water) {
            if (nk === K.water || isOpaqueKind(nk)) continue;
          } else if (kind === K.leaves) {
            if (isOpaqueKind(nk) || nk === K.leaves) continue;
          } else if (isOpaqueKind(nk)) continue;
          const bk = buckets[kind];
          const base = bk.pos.length / 3;
          const ao = [3, 3, 3, 3];
          if (kind !== K.water && kind !== K.lava) {
            for (let c = 0; c < 4; c++) {
              const [o1, o2] = AO_OFFSETS[f][c];
              const s1 = occ(nx + o1[0], ny + o1[1], nz + o1[2]);
              const s2 = occ(nx + o2[0], ny + o2[1], nz + o2[2]);
              const cc = occ(nx + o1[0] + o2[0], ny + o1[1] + o2[1], nz + o1[2] + o2[2]);
              ao[c] = s1 && s2 ? 0 : 3 - (s1 + s2 + cc);
            }
          }
          const tile = face.tex === 'top' ? def.top : face.tex === 'bottom' ? def.bottom : def.side;
          let uvs: number[];
          if (kind === K.water) {
            // World-space UVs so the water texture tiles and can scroll.
            uvs = [];
            for (const c of face.c) {
              const wx = x + c[0];
              const wy = y + c[1];
              const wz = z + c[2];
              if (face.n[1] !== 0) uvs.push(wx, wz);
              else uvs.push(face.n[0] !== 0 ? wz : wx, wy);
            }
          } else {
            const [u0, v0, u1, v1] = tileUV(tile);
            uvs = [u0, v0, u1, v0, u1, v1, u0, v1];
          }
          // Tiny per-block brightness jitter breaks up large flat areas.
          const jitter = 0.94 + hash3(x, y, z, 11) * 0.12;
          tint.setRGB(jitter, jitter, jitter);
          for (let c = 0; c < 4; c++) {
            const cr = face.c[c];
            bk.pos.push(x + cr[0], y + cr[1], z + cr[2]);
            bk.nor.push(face.n[0], face.n[1], face.n[2]);
            bk.uv.push(uvs[c * 2], uvs[c * 2 + 1]);
            const a = AO_LEVELS[ao[c]] * tint.r;
            bk.col.push(a, a, a);
          }
          if (ao[0] + ao[2] < ao[1] + ao[3]) bk.idx.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
          else bk.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
        }
      }
    }
  }
  return buckets.map(bucketGeometry);
}

type Materials = {
  solid: THREE.MeshStandardMaterial;
  glow: THREE.MeshStandardMaterial;
  lava: THREE.MeshStandardMaterial;
  leaves: THREE.MeshStandardMaterial;
  cross: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;
};

function gridToGroup(g: Grid, m: Materials, shadows: boolean) {
  const group = new THREE.Group();
  const geos = meshGrid(g);
  const mats = [m.solid, m.glow, m.lava, m.leaves, m.cross, m.water];
  geos.forEach((geo, i) => {
    if (!geo) return;
    const mesh = new THREE.Mesh(geo, mats[i]);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    if (shadows && (i === K.solid || i === K.leaves)) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    } else if (shadows && i !== K.water) mesh.receiveShadow = true;
    group.add(mesh);
  });
  return group;
}

// ------------------------------------------------------------------ box models (characters)
type Box = [x: number, y: number, z: number, w: number, h: number, d: number, color: number];
function boxesGeometry(boxes: Box[]) {
  const base = new THREE.BoxGeometry(1, 1, 1);
  const bp = base.attributes.position;
  const bn = base.attributes.normal;
  const bi = base.index!;
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const c = new THREE.Color();
  for (const [x, y, z, w, h, d, color] of boxes) {
    const off = pos.length / 3;
    c.setHex(color);
    for (let i = 0; i < bp.count; i++) {
      pos.push(bp.getX(i) * w + x, bp.getY(i) * h + y, bp.getZ(i) * d + z);
      nor.push(bn.getX(i), bn.getY(i), bn.getZ(i));
      // Faces pointing down are a touch darker, like a baked occlusion pass.
      const shade = bn.getY(i) < -0.5 ? 0.72 : 1;
      col.push(c.r * shade, c.g * shade, c.b * shade);
    }
    for (let i = 0; i < bi.count; i++) idx.push(bi.getX(i) + off);
  }
  base.dispose();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

type Actor = { group: THREE.Group; update(t: number): void; geometries: THREE.BufferGeometry[] };

function actorMesh(boxes: Box[], mat: THREE.Material, geometries: THREE.BufferGeometry[], shadows: boolean) {
  const geo = boxesGeometry(boxes);
  geometries.push(geo);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = shadows;
  mesh.receiveShadow = shadows;
  return mesh;
}

/** The hooded builder, seen from behind: pale cloak with purple trim, travel pack, crystal blade.
 *  (A pale cloak keeps the silhouette readable against the dark, purple-lit night.) */
function buildHero(mat: THREE.Material, glowMat: THREE.Material, shadows: boolean): Actor {
  const geos: THREE.BufferGeometry[] = [];
  const HOODIE = 0xd8cdea;
  const HOOD = 0xcdbfe3;
  const TRIM = 0x7a3fd6;
  const PANTS = 0x2e2a3a;
  const BOOT = 0x4a3020;
  const PACK = 0x6b4a2e;
  const FLAP = 0x7d5838;
  const STRAP = 0x3a2616;
  const SKIN = 0xc89a74;
  const group = new THREE.Group();
  group.add(
    actorMesh(
      [
        [-0.14, 0.44, 0, 0.26, 0.6, 0.28, PANTS],
        [0.14, 0.44, 0, 0.26, 0.6, 0.28, PANTS],
        [-0.14, 0.09, -0.01, 0.28, 0.18, 0.32, BOOT],
        [0.14, 0.09, -0.01, 0.28, 0.18, 0.32, BOOT],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const torso = new THREE.Group();
  torso.position.y = 0.74;
  group.add(torso);
  torso.add(
    actorMesh(
      [
        [0, 0.38, 0, 0.6, 0.76, 0.32, HOODIE],
        [0, 0.03, 0, 0.62, 0.08, 0.34, STRAP],
        [0, 0.42, 0.22, 0.46, 0.52, 0.14, PACK],
        [0, 0.6, 0.3, 0.46, 0.16, 0.03, FLAP],
        [-0.17, 0.4, 0.3, 0.06, 0.5, 0.025, STRAP],
        [0.17, 0.4, 0.3, 0.06, 0.5, 0.025, STRAP],
        [0, 0.5, 0.315, 0.1, 0.08, 0.02, 0xd9a520],
        [0, 0.74, 0.22, 0.54, 0.14, 0.18, 0x8a6a4a],
        [0, 0.74, 0.22, 0.56, 0.05, 0.19, STRAP],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const head = new THREE.Group();
  head.position.y = 0.76;
  torso.add(head);
  head.add(
    actorMesh(
      [
        [0, 0.27, 0, 0.54, 0.54, 0.54, HOOD],
        [0, 0.16, 0.25, 0.4, 0.3, 0.08, HOOD],
        [0, 0.05, 0.24, 0.3, 0.12, 0.1, TRIM],
        [0, 0.56, 0.02, 0.56, 0.04, 0.56, TRIM],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const arm = (side: number) => {
    const a = new THREE.Group();
    a.position.set(side * 0.41, 0.7, 0);
    a.add(
      actorMesh(
        [
          [0, -0.32, 0, 0.22, 0.66, 0.26, HOODIE],
          [0, -0.6, 0, 0.23, 0.1, 0.27, TRIM],
          [0, -0.71, 0, 0.2, 0.12, 0.22, SKIN],
        ],
        mat,
        geos,
        shadows,
      ),
    );
    torso.add(a);
    return a;
  };
  const leftArm = arm(-1);
  const rightArm = arm(1);
  // Crystal blade in the right hand, pointing down and forward.
  const blade = new THREE.Group();
  blade.position.set(0, -0.72, -0.04);
  blade.rotation.x = -0.55;
  rightArm.add(blade);
  blade.add(actorMesh([[0, -0.08, 0, 0.06, 0.22, 0.06, 0x3a2616], [0, 0.04, 0, 0.22, 0.05, 0.08, 0xd9a520]], mat, geos, shadows));
  const bladeGeo = boxesGeometry([[0, -0.55, 0, 0.09, 0.74, 0.035, 0xffffff]]);
  geos.push(bladeGeo);
  blade.add(new THREE.Mesh(bladeGeo, glowMat));
  return {
    group,
    geometries: geos,
    update(t) {
      const breathe = Math.sin(t * 1.6) * 0.012;
      torso.position.y = 0.74 + breathe;
      head.rotation.y = Math.sin(t * 0.35) * 0.18;
      head.rotation.x = Math.sin(t * 0.5) * 0.04;
      leftArm.rotation.x = Math.sin(t * 1.6) * 0.04;
      rightArm.rotation.x = -0.08 + Math.sin(t * 1.6 + 1) * 0.04;
    },
  };
}

function buildFox(mat: THREE.Material, shadows: boolean): Actor {
  const geos: THREE.BufferGeometry[] = [];
  const O = 0xe2722a;
  const W = 0xf5efe6;
  const DK = 0x3a2a22;
  const group = new THREE.Group();
  group.add(
    actorMesh(
      [
        [0, 0.3, 0.05, 0.34, 0.36, 0.52, O],
        [0, 0.36, -0.21, 0.26, 0.26, 0.06, W],
        [-0.1, 0.1, -0.17, 0.09, 0.2, 0.09, DK],
        [0.1, 0.1, -0.17, 0.09, 0.2, 0.09, DK],
        [-0.15, 0.12, 0.16, 0.1, 0.22, 0.26, O],
        [0.15, 0.12, 0.16, 0.1, 0.22, 0.26, O],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const head = new THREE.Group();
  head.position.set(0, 0.62, -0.16);
  group.add(head);
  head.add(
    actorMesh(
      [
        [0, 0, 0, 0.36, 0.3, 0.32, O],
        [0, -0.06, -0.22, 0.16, 0.12, 0.14, W],
        [0, -0.03, -0.3, 0.05, 0.05, 0.03, 0x141010],
        [-0.12, 0.21, 0.03, 0.1, 0.14, 0.06, O],
        [0.12, 0.21, 0.03, 0.1, 0.14, 0.06, O],
        [-0.12, 0.29, 0.03, 0.1, 0.04, 0.065, DK],
        [0.12, 0.29, 0.03, 0.1, 0.04, 0.065, DK],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const tail = new THREE.Group();
  tail.position.set(0, 0.2, 0.3);
  group.add(tail);
  tail.add(actorMesh([[0.05, 0.02, 0.2, 0.17, 0.17, 0.44, O], [0.08, 0.02, 0.44, 0.175, 0.175, 0.1, W]], mat, geos, shadows));
  return {
    group,
    geometries: geos,
    update(t) {
      tail.rotation.y = 0.5 + Math.sin(t * 2.4) * 0.35;
      head.rotation.y = Math.sin(t * 0.45 + 1.2) * 0.3;
      head.rotation.z = Math.sin(t * 0.3) * 0.06;
    },
  };
}

function buildGolem(mat: THREE.Material, glowMat: THREE.Material, shadows: boolean): Actor {
  const geos: THREE.BufferGeometry[] = [];
  const ST = 0x81868d;
  const SD = 0x686d74;
  const MO = 0x5f9e3a;
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  body.add(
    actorMesh(
      [
        [0, 0.62, 0, 0.92, 0.84, 0.7, ST],
        [0, 1.06, 0, 0.94, 0.06, 0.72, MO],
        [-0.2, 0.98, 0.18, 0.3, 0.12, 0.3, MO],
        [0.28, 0.85, -0.36, 0.2, 0.22, 0.04, MO],
        [-0.56, 0.5, 0, 0.22, 0.56, 0.28, SD],
        [0.56, 0.5, 0, 0.22, 0.56, 0.28, SD],
        [-0.22, 0.11, 0, 0.3, 0.22, 0.32, SD],
        [0.22, 0.11, 0, 0.3, 0.22, 0.32, SD],
        [0, 0.6, -0.36, 0.5, 0.06, 0.04, SD],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const eyesGeo = boxesGeometry([
    [-0.18, 0.78, -0.36, 0.14, 0.09, 0.03, 0xffffff],
    [0.18, 0.78, -0.36, 0.14, 0.09, 0.03, 0xffffff],
    [0.16, 1.2, 0.06, 0.12, 0.26, 0.12, 0xffffff],
    [0.3, 1.15, 0.12, 0.08, 0.16, 0.08, 0xffffff],
  ]);
  geos.push(eyesGeo);
  const eyes = new THREE.Mesh(eyesGeo, glowMat);
  body.add(eyes);
  return {
    group,
    geometries: geos,
    update(t) {
      body.position.y = Math.abs(Math.sin(t * 0.9)) * 0.03;
      body.rotation.y = Math.sin(t * 0.4) * 0.08;
      eyes.visible = Math.sin(t * 0.7) > -0.97;
    },
  };
}

function buildOwl(mat: THREE.Material, glowMat: THREE.Material, shadows: boolean): Actor {
  const geos: THREE.BufferGeometry[] = [];
  const OW = 0x6e6386;
  const OD = 0x4f4566;
  const group = new THREE.Group();
  group.add(
    actorMesh(
      [
        [0, 0.32, 0, 0.42, 0.5, 0.36, OW],
        [0, 0.28, -0.185, 0.3, 0.36, 0.02, 0xd3cae0],
        [-0.23, 0.32, 0.02, 0.06, 0.42, 0.3, OD],
        [0.23, 0.32, 0.02, 0.06, 0.42, 0.3, OD],
        [-0.08, 0.04, -0.06, 0.1, 0.06, 0.12, 0xe0a640],
        [0.08, 0.04, -0.06, 0.1, 0.06, 0.12, 0xe0a640],
        [0, 0.12, 0.2, 0.26, 0.12, 0.1, OD],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const head = new THREE.Group();
  head.position.y = 0.72;
  group.add(head);
  head.add(
    actorMesh(
      [
        [0, 0, 0, 0.44, 0.34, 0.38, OW],
        [-0.1, 0.02, -0.205, 0.05, 0.05, 0.01, 0x101010],
        [0.1, 0.02, -0.205, 0.05, 0.05, 0.01, 0x101010],
        [0, -0.07, -0.2, 0.05, 0.07, 0.03, 0xe0a640],
        [-0.15, 0.2, 0, 0.08, 0.1, 0.08, OD],
        [0.15, 0.2, 0, 0.08, 0.1, 0.08, OD],
      ],
      mat,
      geos,
      shadows,
    ),
  );
  const eyeGeo = boxesGeometry([
    [-0.1, 0.02, -0.196, 0.13, 0.13, 0.01, 0xffffff],
    [0.1, 0.02, -0.196, 0.13, 0.13, 0.01, 0xffffff],
  ]);
  geos.push(eyeGeo);
  const eyes = new THREE.Mesh(eyeGeo, glowMat);
  head.add(eyes);
  return {
    group,
    geometries: geos,
    update(t) {
      const turn = Math.sin(t * 0.25);
      head.rotation.y = Math.abs(turn) > 0.8 ? Math.sign(turn) * 0.9 : turn * 0.3;
      eyes.scale.y = Math.sin(t * 1.3) > 0.985 ? 0.1 : 1;
    },
  };
}

// ------------------------------------------------------------------ world A (our side of the portal)
const HERO = new THREE.Vector3(-2.6, 0, 11.6);
const FOX = new THREE.Vector3(-0.5, 0, 12.1);
const GOLEM = new THREE.Vector3(-7.9, 3, 7.5);
const OWL = new THREE.Vector3(7.4, 3, 5.6);
const PORTAL = { x0: -4, x1: 4, y0: -1, y1: 10, z: 0 };

function buildWorldA() {
  const g = new Grid(-26, -9, -9, 53, 34, 37);
  const column = (x: number, z: number, top: number, bottom = -8) => {
    for (let y = g.y0; y < g.y0 + g.sy; y++) g.set(x, y, z, B.air);
    for (let y = bottom; y <= top; y++) {
      const h = hash3(x, y, z, 2);
      let b: number = B.stone;
      if (y === top) b = B.grass;
      else if (y >= top - 2) b = B.dirt;
      else if (h < 0.12) b = B.cobble;
      else if (h < 0.18) b = B.moss;
      g.set(x, y, z, b);
    }
  };
  for (let x = -26; x <= 26; x++) {
    for (let z = -9; z <= 27; z++) {
      let top = -100;
      const ax = Math.abs(x);
      // The hill the builder stands on.
      const hx = (x + 0.6) / 6.4;
      const hz = (z - 12.6) / 5.4;
      const hd = hx * hx + hz * hz;
      if (hd < 1) top = Math.max(top, hd < 0.48 ? -1 : hd < 0.76 ? -2 : -3);
      // Foreground ground toward the camera.
      if (z >= 15) top = Math.max(top, -2 + Math.round(noise2(x * 0.22, z * 0.22) * 1.5) - (z > 22 ? 1 : 0));
      // Floor of the lava basin.
      if (z >= 1 && z <= 10 && ax <= 9) top = Math.max(top, -4);
      // Cliffs rising on both sides.
      if (x <= -7) top = Math.max(top, Math.floor((-x - 7) * 0.62 + noise2(x * 0.2, z * 0.2) * 2.4) + (z < 3 ? 2 : 0));
      if (x >= 7) top = Math.max(top, Math.floor((x - 7) * 0.5 + noise2(x * 0.2 + 9, z * 0.2) * 2.2) + (z < 3 ? 2 : 0));
      if (top > -100) column(x, z, Math.min(top, 14));
    }
  }
  // Tall rock stacks flanking the portal.
  for (let x = -12; x <= -7; x++) for (let z = -6; z <= 2; z++) column(x, z, 5 + Math.floor(noise2(x * 0.5, z * 0.5, 3) * 4));
  for (let x = 7; x <= 11; x++) for (let z = -6; z <= 0; z++) column(x, z, 1);
  // Ledges for the golem (left) and the owl (right).
  for (let x = -10; x <= -7; x++) for (let z = 6; z <= 9; z++) column(x, z, 2);
  for (let x = 6; x <= 9; x++) for (let z = 4; z <= 7; z++) column(x, z, 2);
  // Lava pool between the hill and the portal, plus a lava fall down the left cliff.
  for (let x = -8; x <= 7; x++) {
    for (let z = 1; z <= 9; z++) {
      if (g.get(x, -3, z) === B.air && g.get(x, -4, z)) g.set(x, -3, z, B.lava);
    }
  }
  // (kept below the golem's ledge so it never hides the golem)
  for (let y = -3; y <= 0; y++) g.set(-8, y, 10, B.lava);
  for (let y = -3; y <= -2; y++) g.set(-8, y, 11, B.lava);
  // Water basin on the right, fed by the waterfall from the floating island.
  for (let x = 8; x <= 10; x++) for (let z = -3; z <= 0; z++) g.set(x, 2, z, B.water);
  for (let x = 7; x <= 11; x++) {
    g.set(x, 2, -4, B.stone);
    g.set(x, 2, 1, B.stone);
  }
  for (let z = -4; z <= 1; z++) {
    g.set(7, 2, z, B.stone);
    g.set(11, 2, z, B.cobble);
  }
  // The portal: riftstone frame, two blocks thick, with glowing crystal inserts.
  for (let x = -6; x <= 5; x++) {
    for (let y = -3; y <= 11; y++) {
      for (let z = -1; z <= 0; z++) {
        const inside = x >= PORTAL.x0 && x < PORTAL.x1 && y >= PORTAL.y0 && y < PORTAL.y1;
        g.set(x, y, z, inside ? B.air : B.rift);
      }
    }
  }
  for (const [x, y] of [[-6, 1], [-5, 4], [-6, 7], [5, 0], [4, 3], [5, 6], [4, 9], [-2, 11], [1, 10], [-5, 10]] as const) g.set(x, y, 0, B.crystal);
  // Broken riftstone around the base and floating debris near the top.
  for (const [x, y, z] of [[-7, -2, 1], [6, -2, 0], [-7, 12, 0], [6, 13, -1], [-8, 14, 2], [7, 11, 2], [-3, 14, -1], [3, 15, 1]] as const) g.set(x, y, z, hash3(x, y, z) < 0.5 ? B.rift : B.dirt);
  // Trees.
  const tree = (x: number, z: number, h: number) => {
    const base = g.top(x, z) + 1;
    for (let y = base; y < base + h; y++) g.set(x, y, z, B.log);
    for (let dx = -2; dx <= 2; dx++)
      for (let dz = -2; dz <= 2; dz++)
        for (let dy = -1; dy <= 2; dy++) {
          if (Math.abs(dx) + Math.abs(dz) + Math.max(0, dy) > 3) continue;
          if (g.get(x + dx, base + h + dy - 1, z + dz) === B.air) g.set(x + dx, base + h + dy - 1, z + dz, B.leaves);
        }
  };
  tree(13, 9, 4);
  tree(-16, 13, 5);
  tree(18, 2, 5);
  // Lanterns.
  g.set(-9, 6, -1, B.glow);
  // Plants on grass tops, keeping the spots where the characters stand clear.
  for (let x = g.x0; x < g.x0 + g.sx; x++) {
    for (let z = g.z0; z < g.z0 + g.sz; z++) {
      const y = g.top(x, z);
      if (g.get(x, y, z) !== B.grass) continue;
      const near = (p: THREE.Vector3, r: number) => Math.abs(x + 0.5 - p.x) < r && Math.abs(z + 0.5 - p.z) < r;
      if (near(HERO, 1.1) || near(FOX, 0.9) || near(GOLEM, 1.2) || near(OWL, 1)) continue;
      const h = hash3(x, y, z, 9);
      const plant = h < 0.16 ? B.tuft : h < 0.19 ? B.flowerRed : h < 0.22 ? B.flowerYellow : h < 0.245 ? B.flowerPurple : 0;
      if (plant) g.set(x, y + 1, z, plant);
    }
  }
  return g;
}

/** A floating island: grass on top, tapering rock underneath, vines hanging off the rim. */
function buildIsland(radius: number, depth: number, seed: number, extras?: (g: Grid) => void) {
  const R = Math.ceil(radius) + 1;
  // Extra room below for waterfalls and hanging lanterns.
  const g = new Grid(-R - 2, -depth - 18, -R - 2, R * 2 + 5, depth + 30, R * 2 + 5);
  for (let x = -R; x <= R; x++) {
    for (let z = -R; z <= R; z++) {
      const d = Math.hypot(x, z) + (noise2(x * 0.4, z * 0.4, seed) - 0.5) * 1.6;
      if (d > radius) continue;
      const bottom = -Math.round((1 - d / radius) * depth + noise2(x * 0.7, z * 0.7, seed + 1) * 1.5);
      for (let y = bottom; y <= 0; y++) g.set(x, y, z, y === 0 ? B.grass : y >= -1 ? B.dirt : hash3(x, y, z, seed) < 0.2 ? B.cobble : B.stone);
      if (d > radius - 1.4 && hash3(x, 0, z, seed + 3) < 0.35) {
        const len = 1 + Math.floor(hash3(x, 1, z, seed) * 3);
        for (let k = 1; k <= len; k++) if (g.get(x, bottom - k, z) === B.air) g.set(x, bottom - k, z, B.vine);
      }
      if (d < radius - 1 && hash3(x, 2, z, seed) < 0.18) g.set(x, 1, z, hash3(x, 3, z, seed) < 0.8 ? B.tuft : B.flowerPurple);
    }
  }
  extras?.(g);
  return g;
}

/** Hangs a lantern on a short vine under the lowest block of a column. */
function hangLantern(g: Grid, x: number, z: number) {
  let y = 0;
  while (y > -30 && g.get(x, y - 1, z) !== B.air && g.get(x, y - 1, z) !== B.vine) y--;
  g.set(x, y - 1, z, B.vine);
  g.set(x, y - 2, z, B.glow);
}

// ------------------------------------------------------------------ world B (through the portal)
const CASTLE = { x: 0, y: 4, z: -62 };

function buildWorldB() {
  const g = new Grid(-62, -13, -112, 125, 44, 92);
  const disc = (cx: number, cy: number, cz: number, radius: number, depth: number, seed: number) => {
    const R = Math.ceil(radius);
    for (let x = -R; x <= R; x++) {
      for (let z = -R; z <= R; z++) {
        const d = Math.hypot(x, z) + (noise2(x * 0.35, z * 0.35, seed) - 0.5) * 1.8;
        if (d > radius) continue;
        const bottom = -Math.round(Math.pow(1 - d / radius, 0.8) * depth + noise2(x * 0.6, z * 0.6, seed + 2) * 2);
        for (let y = bottom; y <= 0; y++) {
          const h = hash3(x, y, z, seed);
          const b = y === 0 ? B.grass : y >= -1 ? B.dirt : h < 0.035 ? B.crystal : h < 0.2 ? B.cobble : B.stone;
          g.set(cx + x, cy + y, cz + z, b);
        }
      }
    }
  };
  const tower = (x0: number, z0: number, size: number, y0: number, y1: number, roofH: number) => {
    for (let x = x0; x < x0 + size; x++)
      for (let z = z0; z < z0 + size; z++)
        for (let y = y0; y <= y1; y++) {
          const edge = x === x0 || z === z0 || x === x0 + size - 1 || z === z0 + size - 1;
          if (!edge) continue;
          const win = (y - y0) % 4 === 2 && size >= 3 && (x === x0 + 1 || z === z0 + 1) && y < y1 - 1;
          g.set(x, y, z, win ? B.window : y < y0 + 2 ? B.darkBrick : B.brick);
        }
    // Stepped roof: an overhanging course, then shrinking squares, a spire and a gold tip.
    let lvl = 0;
    for (let lo = -1, hi = size; lo <= hi; lo++, hi--, lvl++) {
      for (let x = lo; x <= hi; x++) for (let z = lo; z <= hi; z++) g.set(x0 + x, y1 + 1 + lvl, z0 + z, B.roof);
    }
    const cx = x0 + Math.floor(size / 2);
    const cz = z0 + Math.floor(size / 2);
    for (let k = 0; k < roofH; k++) g.set(cx, y1 + 1 + lvl + k, cz, B.roof);
    g.set(cx, y1 + 1 + lvl + roofH, cz, B.gold);
  };
  const treeB = (x: number, y: number, z: number) => {
    for (let k = 0; k < 3; k++) g.set(x, y + k, z, B.log);
    for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 2; dy <= 4; dy++) if (Math.abs(dx) + Math.abs(dz) + (dy - 2) <= 3) g.set(x + dx, y + dy, z + dz, B.leaves);
  };

  // The castle island.
  disc(CASTLE.x, CASTLE.y, CASTLE.z, 11, 16, 41);
  const cy = CASTLE.y + 1;
  const [x0, x1, z0, z1] = [-6, 6, CASTLE.z - 6, CASTLE.z + 6];
  for (let x = x0; x <= x1; x++) {
    for (let z = z0; z <= z1; z++) {
      const wall = x === x0 || x === x1 || z === z0 || z === z1;
      if (!wall) {
        g.set(x, cy - 1, z, B.path);
        continue;
      }
      for (let y = cy; y <= cy + 3; y++) g.set(x, y, z, y < cy + 2 ? B.darkBrick : B.brick);
      if ((x + z) % 2 === 0) g.set(x, cy + 4, z, B.brick);
    }
  }
  for (let x = -1; x <= 1; x++) for (let y = cy; y <= cy + 2; y++) g.set(x, y, z1, B.air);
  g.set(0, cy + 3, z1, B.glow);
  tower(x0 - 1, z0 - 1, 3, cy, cy + 9, 2);
  tower(x1 - 1, z0 - 1, 3, cy, cy + 10, 2);
  tower(x0 - 1, z1 - 1, 3, cy, cy + 8, 2);
  tower(x1 - 1, z1 - 1, 3, cy, cy + 8, 2);
  tower(-3, CASTLE.z - 4, 6, cy, cy + 12, 4);
  tower(-9, CASTLE.z + 1, 2, cy, cy + 14, 3);
  tower(8, CASTLE.z - 2, 2, cy, cy + 13, 3);
  tower(3, CASTLE.z - 9, 3, cy, cy + 16, 3);
  tower(-6, CASTLE.z - 10, 2, cy, cy + 11, 2);
  treeB(-9, cy, CASTLE.z + 6);
  treeB(9, cy, CASTLE.z + 5);
  treeB(-4, cy, CASTLE.z + 9);

  // Smaller islands, a tower island with a waterfall, rocks in the lake.
  disc(17, 1, -46, 4.5, 8, 51);
  tower(16, -47, 3, 2, 15, 3);
  for (let y = -10; y <= 0; y++) g.set(13, y, -46, B.water);
  disc(-16, 2, -44, 4.5, 7, 61);
  treeB(-16, 3, -44);
  disc(-28, 9, -78, 3.5, 6, 71);
  treeB(-28, 10, -78);
  disc(26, 12, -86, 3.5, 6, 81);
  disc(-20, 15, -96, 3, 5, 91);
  for (const [x, z, r, h] of [[7, -34, 3, 3], [-10, -31, 2.5, 2], [-24, -52, 4, 4], [20, -64, 3, 2]] as const) {
    for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++)
      for (let dz = -Math.ceil(r); dz <= Math.ceil(r); dz++) {
        const d = Math.hypot(dx, dz);
        if (d > r) continue;
        const top = -11 + Math.round(h * (1 - d / r)) + (d < 1 ? 1 : 0);
        for (let y = -12; y <= top; y++) g.set(x + dx, y, z + dz, y === top ? B.grass : B.stone);
      }
  }
  tower(6, -35, 3, -8, -4, 2);

  // Far mountains, snow on the peaks.
  for (let x = -62; x <= 62; x++) {
    for (let z = -112; z <= -100; z++) {
      const h = Math.floor(-12 + 6 + 16 * noise2(x * 0.07, z * 0.05, 7) + 7 * noise2(x * 0.2, z * 0.2, 8) + (z + 112) * -0.6);
      for (let y = -12; y <= h; y++) g.set(x, y, z, y === h && h > 4 ? B.snow : y === h ? B.grass : B.stone);
    }
  }
  return g;
}

// ------------------------------------------------------------------ shaders
const NOISE_GLSL = /* glsl */ `
  float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;

const SUNSET_GLSL = /* glsl */ `
  vec3 sunsetSky(vec3 d, vec3 sunDir) {
    float h = d.y;
    // (values are pre-tone-mapping; three's ACES curve lifts them a lot)
    vec3 top = vec3(0.016, 0.02, 0.15);
    vec3 mid = vec3(0.075, 0.062, 0.36);
    vec3 low = vec3(0.56, 0.24, 0.42);
    vec3 hor = vec3(0.9, 0.46, 0.24);
    vec3 col = mix(hor, low, smoothstep(-0.03, 0.03, h));
    col = mix(col, mid, smoothstep(0.02, 0.14, h));
    col = mix(col, top, smoothstep(0.12, 0.48, h));
    // A square, blocky sun with a soft glow around it.
    vec3 sr = normalize(cross(sunDir, vec3(0.0, 1.0, 0.0)));
    vec3 su = cross(sr, sunDir);
    float fw = max(dot(d, sunDir), 1e-3);
    vec2 sq2 = vec2(dot(d, sr), dot(d, su)) / fw;
    float sq = max(abs(sq2.x), abs(sq2.y));
    float disk = (1.0 - smoothstep(0.026, 0.03, sq)) * step(0.0, dot(d, sunDir));
    float sd = max(dot(d, sunDir), 0.0);
    col += vec3(1.5, 1.25, 0.9) * (disk * 2.6 + pow(sd, 90.0) * 0.35 + pow(sd, 16.0) * 0.12);
    return col;
  }
`;

// ------------------------------------------------------------------ theme presets
type Look = {
  skyTop: THREE.Color; skyHorizon: THREE.Color; skyBottom: THREE.Color; stars: number; sun: number;
  fog: THREE.Color; fogDensity: number; hemiSky: THREE.Color; hemiGround: THREE.Color; hemi: number;
  key: THREE.Color; keyInt: number; keyPos: THREE.Vector3; fill: number; portalArea: number; portalPoint: number;
  lava: number; glow: number; lavaGlow: number; bloom: number; threshold: number; exposure: number; clouds: number;
};
const LOOKS: Record<WorldTheme, Look> = {
  light: {
    skyTop: new THREE.Color(0x3d7fe6), skyHorizon: new THREE.Color(0xcfe0ff), skyBottom: new THREE.Color(0xaebfe0), stars: 0, sun: 1,
    fog: new THREE.Color(0xcddcf5), fogDensity: 0.009, hemiSky: new THREE.Color(0xd6e6ff), hemiGround: new THREE.Color(0x6e5c44), hemi: 1.15,
    key: new THREE.Color(0xfff0dc), keyInt: 2.6, keyPos: new THREE.Vector3(-14, 26, 6), fill: 0.5, portalArea: 2.2, portalPoint: 7,
    lava: 6, glow: 0.9, lavaGlow: 1.0, bloom: 0.32, threshold: 1.1, exposure: 1.0, clouds: 1,
  },
  dark: {
    skyTop: new THREE.Color(0x020106), skyHorizon: new THREE.Color(0x140826), skyBottom: new THREE.Color(0x040108), stars: 1, sun: 0,
    fog: new THREE.Color(0x0a0514), fogDensity: 0.018, hemiSky: new THREE.Color(0x3d2c6e), hemiGround: new THREE.Color(0x0a0610), hemi: 0.6,
    key: new THREE.Color(0xb48cff), keyInt: 1.3, keyPos: new THREE.Vector3(1, 16, -16), fill: 0.6, portalArea: 4.5, portalPoint: 14,
    lava: 20, glow: 1.8, lavaGlow: 2.0, bloom: 0.6, threshold: 1.05, exposure: 1.0, clouds: 0,
  },
};

// Camera path: scroll progress -> position, look target, field of view.
const KEYS: { p: number; pos: [number, number, number]; look: [number, number, number]; fov: number }[] = [
  // Opening frame mirrors the reference: portal right of centre, the builder just left of it.
  { p: 0.0, pos: [-1.8, 3.4, 21.5], look: [-4.6, 4.3, 0], fov: 54 },
  { p: 0.18, pos: [-2.2, 3.1, 18.4], look: [-3.7, 4.3, 0], fov: 54 },
  { p: 0.34, pos: [-2.9, 2.85, 15.6], look: [-2.4, 4.4, 0], fov: 55 },
  // Over the builder's left shoulder, as the reference shot ends.
  { p: 0.46, pos: [-4.6, 2.35, 14.4], look: [-1.2, 4.5, 0], fov: 56 },
  { p: 0.56, pos: [-2.2, 3.5, 8.4], look: [-0.6, 4.6, -4], fov: 57 },
  { p: 0.64, pos: [-1.0, 4.1, 4.2], look: [-0.5, 4.7, -10], fov: 58 },
  { p: 0.7, pos: [-0.5, 4.5, 1.2], look: [-0.5, 4.8, -16], fov: 60 },
  { p: 0.76, pos: [-0.4, 4.9, -4], look: [-0.2, 6, -30], fov: 62 },
  { p: 0.88, pos: [0.2, 6.3, -24], look: [0, 8.5, -62], fov: 56 },
  { p: 1.0, pos: [0.5, 7.0, -31], look: [0, 9, -62], fov: 54 },
];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ------------------------------------------------------------------ the world
// Hands the main thread back to the browser between the heavy steps of building the world,
// so a tap or a key pressed meanwhile is answered at once instead of after the whole build.
function yieldToMain() {
  const scheduler = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  return scheduler?.yield ? scheduler.yield() : new Promise<void>((resolve) => setTimeout(resolve, 0));
}

export async function createVoxelWorld(canvas: HTMLCanvasElement, opts: { lowPower: boolean; theme: WorldTheme }): Promise<VoxelWorld> {
  const { lowPower } = opts;
  const shadows = !lowPower;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  const maxDpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);
  let dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  RectAreaLightUniformsLib.init();

  const disposables: { dispose(): void }[] = [];
  const track = <D extends { dispose(): void }>(x: D) => {
    disposables.push(x);
    return x;
  };

  // Textures
  const atlas = buildAtlas();
  await yieldToMain();
  const setupTex = (tex: THREE.Texture, srgb = true) => {
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return track(tex);
  };
  const atlasTex = setupTex(new THREE.CanvasTexture(atlas.color));
  const emissiveTex = setupTex(new THREE.CanvasTexture(atlas.emissive));
  const waterTex = setupTex(new THREE.CanvasTexture(atlas.water));
  waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;
  waterTex.minFilter = THREE.NearestFilter;
  waterTex.generateMipmaps = false;

  const makeMaterials = (): Materials => ({
    solid: track(new THREE.MeshStandardMaterial({ map: atlasTex, vertexColors: true, roughness: 0.95, metalness: 0 })),
    glow: track(new THREE.MeshStandardMaterial({ map: atlasTex, emissiveMap: emissiveTex, emissive: 0xffffff, emissiveIntensity: 1.6, vertexColors: true, roughness: 0.6 })),
    lava: track(new THREE.MeshStandardMaterial({ map: atlasTex, emissiveMap: emissiveTex, emissive: 0xffffff, emissiveIntensity: 2, vertexColors: true, roughness: 0.8 })),
    leaves: track(new THREE.MeshStandardMaterial({ map: atlasTex, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 })),
    cross: track(new THREE.MeshStandardMaterial({ map: atlasTex, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 })),
    // Water glows faintly, so the waterfall still reads as bright blue at night.
    water: track(new THREE.MeshStandardMaterial({ map: waterTex, emissiveMap: waterTex, emissive: 0x3d7dff, emissiveIntensity: 0.15, transparent: true, opacity: 0.84, roughness: 0.25, metalness: 0.05, depthWrite: false })),
  });

  // ---------------------------------------------------------------- scene A
  const sceneA = new THREE.Scene();
  sceneA.background = new THREE.Color(0x080808);
  sceneA.fog = new THREE.FogExp2(0x0c0616, 0.02);
  const matA = makeMaterials();

  const skyUniforms = {
    uTop: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uBottom: { value: new THREE.Color() },
    uStars: { value: 0 },
    uSun: { value: 0 },
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.45, 0.62, 0.35).normalize() },
  };
  const skyA = new THREE.Mesh(
    track(new THREE.SphereGeometry(320, 32, 16)),
    track(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: skyUniforms,
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uBottom;
          uniform float uStars; uniform float uSun; uniform float uTime; uniform vec3 uSunDir;
          varying vec3 vDir;
          float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          void main() {
            vec3 d = normalize(vDir);
            float h = d.y;
            vec3 col = h > 0.0 ? mix(uHorizon, uTop, pow(smoothstep(0.0, 0.7, h), 0.75)) : mix(uHorizon, uBottom, smoothstep(0.0, -0.25, h));
            if (uStars > 0.001) {
              vec3 cell = floor(d * 170.0);
              float s = hash(cell);
              float tw = 0.55 + 0.45 * sin(uTime * 1.7 + s * 60.0);
              col += vec3(0.9, 0.82, 1.0) * step(0.9972, s) * tw * uStars * smoothstep(0.03, 0.3, h) * 2.2;
            }
            float sd = max(dot(d, normalize(uSunDir)), 0.0);
            col += vec3(1.3, 1.2, 1.0) * (pow(sd, 1200.0) * 9.0 + pow(sd, 18.0) * 0.18) * uSun;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    ),
  );
  skyA.frustumCulled = false;
  skyA.renderOrder = -1;
  sceneA.add(skyA);

  const worldA = gridToGroup(buildWorldA(), matA, shadows);
  sceneA.add(worldA);
  await yieldToMain();

  const islandTL = gridToGroup(
    buildIsland(4.6, 8, 11, (g) => {
      hangLantern(g, -2, 1);
      hangLantern(g, 2, -2);
      hangLantern(g, 3, 2);
    }),
    matA,
    shadows,
  );
  islandTL.position.set(-14, 13, 4);
  sceneA.add(islandTL);
  const islandTR = gridToGroup(
    buildIsland(4.2, 7, 23, (g) => {
      for (let y = 1; y <= 3; y++) g.set(1, y, 1, B.log);
      for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = 3; dy <= 5; dy++) if (Math.abs(dx) + Math.abs(dz) + (dy - 3) <= 3) g.set(1 + dx, dy, 1 + dz, B.leaves);
      // Waterfall pouring off the west rim down into the basin below.
      for (let y = -14; y <= 0; y++) g.set(-3, y, 0, B.water);
    }),
    matA,
    shadows,
  );
  islandTR.position.set(12, 15, -1);
  sceneA.add(islandTR);
  const islandFar = gridToGroup(buildIsland(3.2, 6, 37), matA, false);
  islandFar.position.set(-24, 19, -22);
  sceneA.add(islandFar);
  const islandFar2 = gridToGroup(buildIsland(3.6, 6, 47), matA, false);
  islandFar2.position.set(25, 22, -28);
  sceneA.add(islandFar2);
  await yieldToMain();

  // Day clouds: flat blocky slabs, hidden at night.
  const cloudMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.25, transparent: true, opacity: 0.92, roughness: 1, fog: false }));
  const cloudGeo = track(new THREE.BoxGeometry(1, 1, 1));
  const CLOUDS = 26;
  const clouds = new THREE.InstancedMesh(cloudGeo, cloudMat, CLOUDS);
  {
    const r = rng(77);
    const m = new THREE.Matrix4();
    for (let i = 0; i < CLOUDS; i++) {
      const sx = 6 + r() * 14;
      const sz = 4 + r() * 8;
      m.compose(new THREE.Vector3(-90 + r() * 180, 34 + r() * 18, -120 + r() * 140), new THREE.Quaternion(), new THREE.Vector3(sx, 1.6 + r() * 1.2, sz));
      clouds.setMatrixAt(i, m);
    }
  }
  sceneA.add(clouds);

  // Characters
  const actorMat = track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
  const bladeMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.55, 3.2), toneMapped: true }));
  const eyeMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.8, 3.6) }));
  const owlEyeMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 1.7, 0.4) }));
  const hero = buildHero(actorMat, bladeMat, shadows);
  hero.group.position.copy(HERO);
  hero.group.rotation.y = 0.06;
  hero.group.scale.setScalar(1.12);
  const fox = buildFox(actorMat, shadows);
  fox.group.position.copy(FOX);
  fox.group.scale.setScalar(1.15);
  fox.group.rotation.y = -0.25;
  const golem = buildGolem(actorMat, eyeMat, shadows);
  golem.group.position.copy(GOLEM);
  // Both side characters face the viewer, as in the reference.
  golem.group.rotation.y = Math.PI + 0.45;
  golem.group.scale.setScalar(1.35);
  const owl = buildOwl(actorMat, owlEyeMat, shadows);
  owl.group.position.copy(OWL);
  owl.group.rotation.y = Math.PI - 0.5;
  owl.group.scale.setScalar(1.2);
  const actors = [hero, fox, golem, owl];
  actors.forEach((a) => sceneA.add(a.group));
  await yieldToMain();

  // Lights
  const hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
  sceneA.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 1);
  key.target.position.set(-1, 0, 9);
  sceneA.add(key, key.target);
  if (shadows) {
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    const sc = key.shadow.camera;
    sc.left = -18;
    sc.right = 18;
    sc.top = 18;
    sc.bottom = -18;
    sc.near = 1;
    sc.far = 90;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 3;
  }
  const fill = new THREE.DirectionalLight(0x8f86c8, 0.4);
  fill.position.set(-6, 8, 34);
  sceneA.add(fill);
  const portalArea = new THREE.RectAreaLight(0xd29cff, 6, 8, 11);
  portalArea.position.set(0, 4.5, 0.15);
  portalArea.lookAt(0, 4.5, 10);
  sceneA.add(portalArea);
  const portalPoint = new THREE.PointLight(0xb04dff, 20, 30, 1.6);
  portalPoint.position.set(0, 4.5, 2.6);
  sceneA.add(portalPoint);
  const lavaLight = new THREE.PointLight(0xff6a1a, 20, 16, 1.7);
  lavaLight.position.set(-0.5, -1.2, 4.5);
  sceneA.add(lavaLight);
  // At night a soft light from behind the camera keeps the builder readable, as in the reference.
  const heroLight = new THREE.PointLight(0xc8b4ff, 0, 10, 1.5);
  heroLight.position.set(-3.4, 3.6, 15.2);
  sceneA.add(heroLight);
  const golemLight = new THREE.PointLight(0xd6c2ff, 0, 6, 1.5);
  golemLight.position.set(-6.2, 5.8, 10.2);
  sceneA.add(golemLight);
  const lavaFallLight = new THREE.PointLight(0xff7a2a, 8, 9, 1.8);
  lavaFallLight.position.set(-6.8, -0.5, 11.2);
  sceneA.add(lavaFallLight);

  // Render target for the view through the portal.
  const rtScale = lowPower ? 0.5 : 0.7;
  const rtB = track(new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }));
  const drawSize = new THREE.Vector2();
  const portalUniforms = {
    tView: { value: rtB.texture },
    uRes: { value: new THREE.Vector2(1, 1) },
    uShift: { value: new THREE.Vector2() },
    uTime: { value: 0 },
    uFade: { value: 0 },
  };
  const portalMesh = new THREE.Mesh(
    track(new THREE.PlaneGeometry(PORTAL.x1 - PORTAL.x0, PORTAL.y1 - PORTAL.y0)),
    track(
      new THREE.ShaderMaterial({
        uniforms: portalUniforms,
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D tView; uniform vec2 uRes; uniform vec2 uShift; uniform float uTime; uniform float uFade;
          varying vec2 vUv;
          ${NOISE_GLSL}
          void main() {
            vec2 suv = gl_FragCoord.xy / uRes - uShift;
            vec2 c = vUv - 0.5;
            float edge = max(abs(c.x) * 2.0, abs(c.y) * 2.0);
            float n = fbm(vec3(c * vec2(5.0, 7.0), uTime * 0.25));
            float k = 1.0 - uFade;
            vec2 wob = (vec2(fbm(vec3(c * 3.0, uTime * 0.3)), fbm(vec3(c * 3.0 + 7.1, uTime * 0.3))) - 0.5) * 0.018 * smoothstep(0.35, 1.0, edge) * k;
            vec3 col = min(texture2D(tView, suv + wob).rgb, vec3(6.0));
            // A thin band of rift energy along the frame; the view itself stays clear.
            float rim = smoothstep(0.9, 1.0, edge + (n - 0.5) * 0.16);
            vec3 energy = mix(vec3(0.5, 0.08, 1.4), vec3(1.6, 0.6, 2.2), n);
            col = mix(col, energy, rim * 0.85 * k);
            col += vec3(0.45, 0.1, 0.85) * pow(edge, 10.0) * 0.5 * k;
            col += vec3(0.2, 0.06, 0.4) * (fbm(vec3(c * 2.0, uTime * 0.15)) - 0.45) * 0.12 * k;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    ),
  );
  portalMesh.position.set((PORTAL.x0 + PORTAL.x1) / 2, (PORTAL.y0 + PORTAL.y1) / 2, PORTAL.z);
  sceneA.add(portalMesh);

  // Soft purple halo hugging the frame.
  const haloTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return track(new THREE.CanvasTexture(c));
  })();
  const halo = new THREE.Mesh(
    track(new THREE.PlaneGeometry(17, 19)),
    track(new THREE.MeshBasicMaterial({ map: haloTex, color: new THREE.Color(0.55, 0.12, 1.0), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })),
  );
  halo.position.set(0, 4.5, -1.3);
  sceneA.add(halo);

  // Particles: motes spiralling into the portal, embers over the lava, fireflies at night.
  const PCOUNT = lowPower ? 320 : 700;
  const pGeo = track(new THREE.BufferGeometry());
  {
    const seeds = new Float32Array(PCOUNT * 4);
    const r = rng(5);
    for (let i = 0; i < PCOUNT; i++) {
      seeds[i * 4] = r();
      seeds[i * 4 + 1] = r();
      seeds[i * 4 + 2] = r();
      seeds[i * 4 + 3] = i % 20 < 7 ? 0 : i % 20 < 15 ? 1 : 2;
    }
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(PCOUNT * 3), 3));
    pGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 4));
  }
  const pUniforms = { uTime: { value: 0 }, uScale: { value: 600 }, uNight: { value: 1 } };
  const particles = new THREE.Points(
    pGeo,
    track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: pUniforms,
        vertexShader: /* glsl */ `
          attribute vec4 aSeed;
          uniform float uTime; uniform float uScale; uniform float uNight;
          varying vec3 vColor; varying float vAlpha;
          void main() {
            vec3 p; vec3 col; float size; float alpha;
            if (aSeed.w < 0.5) {
              float t = fract(aSeed.x + uTime * (0.04 + aSeed.y * 0.05));
              float ang = aSeed.z * 6.2831 + t * 4.0;
              float r = mix(8.5, 0.6, t);
              p = vec3(cos(ang) * r * 0.75, 4.5 + sin(ang) * r * 0.9, mix(7.0, 0.1, t));
              col = mix(vec3(1.4, 0.45, 2.6), vec3(2.4, 1.4, 2.8), aSeed.y);
              size = 0.035 + aSeed.y * 0.05; alpha = sin(t * 3.1416) * (0.35 + 0.35 * uNight);
            } else if (aSeed.w < 1.5) {
              float t = fract(aSeed.x + uTime * (0.1 + aSeed.y * 0.1));
              p = vec3(-7.0 + aSeed.z * 14.0, -2.2 + t * 6.5, 1.3 + aSeed.y * 7.5);
              p.x += sin(t * 6.0 + aSeed.z * 10.0) * 0.4;
              col = vec3(2.8, 1.0, 0.3); size = 0.05 + aSeed.y * 0.05; alpha = (1.0 - t) * smoothstep(0.0, 0.1, t);
            } else {
              vec3 base = vec3(-15.0 + aSeed.x * 30.0, 0.3 + aSeed.y * 8.0, 3.0 + aSeed.z * 18.0);
              p = base + vec3(sin(uTime * 0.6 + aSeed.x * 40.0), sin(uTime * 0.8 + aSeed.y * 30.0) * 0.6, cos(uTime * 0.5 + aSeed.z * 50.0)) * 0.8;
              col = vec3(1.6, 2.2, 0.7); size = 0.045; alpha = (0.5 + 0.5 * sin(uTime * 3.0 + aSeed.x * 60.0)) * 0.8 * uNight;
            }
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = max(1.0, size * uScale / -mv.z);
            vColor = col; vAlpha = alpha;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vColor; varying float vAlpha;
          void main() {
            vec2 q = abs(gl_PointCoord - 0.5);
            float a = 1.0 - smoothstep(0.28, 0.5, max(q.x, q.y));
            gl_FragColor = vec4(vColor, a * vAlpha);
          }
        `,
      }),
    ),
  );
  particles.frustumCulled = false;
  sceneA.add(particles);

  // ---------------------------------------------------------------- scene B (the castle world)
  const sceneB = new THREE.Scene();
  sceneB.background = new THREE.Color(0x2a1458);
  const fogB = new THREE.Color(0x6a4fa0);
  sceneB.fog = new THREE.FogExp2(fogB, 0.0042);
  const matB = makeMaterials();
  matB.glow.emissiveIntensity = 2.2;
  // Sun low and to the right of the castle, as in the reference.
  const sunDirB = new THREE.Vector3(0.36, 0.24, -1).normalize();
  const skyB = new THREE.Mesh(
    track(new THREE.SphereGeometry(320, 32, 16)),
    track(
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uSunDir: { value: sunDirB } },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uSunDir; varying vec3 vDir;
          ${SUNSET_GLSL}
          void main() { gl_FragColor = vec4(sunsetSky(normalize(vDir), uSunDir), 1.0); }
        `,
      }),
    ),
  );
  skyB.frustumCulled = false;
  skyB.renderOrder = -1;
  sceneB.add(skyB);
  await yieldToMain();
  sceneB.add(gridToGroup(buildWorldB(), matB, false));
  await yieldToMain();
  const lakeUniforms = { uSunDir: { value: sunDirB }, uTime: { value: 0 }, uFog: { value: fogB } };
  const lake = new THREE.Mesh(
    track(new THREE.PlaneGeometry(420, 260)),
    track(
      new THREE.ShaderMaterial({
        uniforms: lakeUniforms,
        vertexShader: /* glsl */ `
          varying vec3 vWorld;
          void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uSunDir; uniform float uTime; uniform vec3 uFog; varying vec3 vWorld;
          ${SUNSET_GLSL}
          void main() {
            vec3 V = normalize(cameraPosition - vWorld);
            float w1 = sin(vWorld.x * 0.45 + uTime * 0.9) + sin(vWorld.z * 0.6 - uTime * 0.7) + sin((vWorld.x + vWorld.z) * 0.3 + uTime * 0.5);
            vec3 N = normalize(vec3(w1 * 0.018, 1.0, cos(vWorld.x * 0.21 + vWorld.z * 0.33 + uTime) * 0.025));
            vec3 R = reflect(-V, N);
            R.y = abs(R.y);
            float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
            vec3 deep = vec3(0.02, 0.016, 0.08);
            vec3 col = mix(deep, sunsetSky(R, uSunDir), 0.26 + 0.6 * fres);
            float dist = length(cameraPosition - vWorld);
            float fd = dist * 0.0042;
            col = mix(col, uFog, 1.0 - exp(-fd * fd));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    ),
  );
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(0, -10.05, -120);
  sceneB.add(lake);
  sceneB.add(new THREE.HemisphereLight(0x9c8cff, 0x3a2440, 0.5));
  const sunB = new THREE.DirectionalLight(0xffb07a, 2.6);
  sunB.target.position.set(0, 0, -50);
  sunB.position.copy(sunB.target.position).addScaledVector(sunDirB, 120);
  sceneB.add(sunB, sunB.target);
  const fillB = new THREE.DirectionalLight(0xb59cff, 0.35);
  fillB.position.set(-10, 12, 20);
  sceneB.add(fillB);
  // Blocky clouds drifting in the sunset sky: flat white chunks, mostly axis-aligned.
  const CUBES = 90;
  const cubeMesh = new THREE.InstancedMesh(
    track(new THREE.BoxGeometry(1, 1, 1)),
    track(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2f2, emissiveIntensity: 0.5, roughness: 0.9 })),
    CUBES,
  );
  const cubeData = (() => {
    const r = rng(99);
    return Array.from({ length: CUBES }, () => {
      let x = -44 + r() * 88;
      const z = -12 - r() * 85;
      const y = 9 + r() * 30;
      if (Math.abs(x) < 10 && z < -48 && z > -76 && y < 26) x += x < 0 ? -13 : 13;
      const s = 0.6 + Math.pow(r(), 2) * 2.2;
      return { x, y, z, sx: s * (1 + Math.floor(r() * 3)), sy: s * (0.55 + r() * 0.3), sz: s * (1 + r()), spin: (r() - 0.5) * 0.05, phase: r() * 6.28 };
    });
  })();
  sceneB.add(cubeMesh);
  // A few birds.
  const BIRDS = 9;
  const birdMesh = new THREE.InstancedMesh(
    track(new THREE.BoxGeometry(0.9, 0.08, 0.2)),
    track(new THREE.MeshBasicMaterial({ color: 0x2a1640, fog: true })),
    BIRDS,
  );
  sceneB.add(birdMesh);

  // ---------------------------------------------------------------- camera + post
  const camera = new THREE.PerspectiveCamera(56, 16 / 9, 0.05, 700);
  // Renders the castle world for the portal. From far away it sees a wider angle than the
  // main camera, so the portal frames the whole vista (castle, sky and lake) like the
  // reference; it narrows to the true view before the camera crosses, so the crossing is seamless.
  const camB = new THREE.PerspectiveCamera(56, 16 / 9, 0.05, 700);
  const PORTAL_WIDE = 1.45;
  const portalCenter = new THREE.Vector3((PORTAL.x0 + PORTAL.x1) / 2, (PORTAL.y0 + PORTAL.y1) / 2, PORTAL.z);
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(sceneA, camera);
  composer.addPass(renderPass);
  // Bloom only catches true highlights (crystals, lava, windows, the sun), never the sky.
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.3, 1.05);
  composer.addPass(bloom);
  const fxUniforms = { tDiffuse: { value: null }, uTime: { value: 0 }, uAb: { value: 0 }, uFlash: { value: 0 }, uVig: { value: 0.55 } };
  const fx = new ShaderPass({
    uniforms: fxUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse; uniform float uTime; uniform float uAb; uniform float uFlash; uniform float uVig;
      varying vec2 vUv;
      float rand(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec2 c = vUv - 0.5;
        float r = length(c);
        vec2 off = c * (0.002 + uAb * 0.03) * r;
        vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
        col *= mix(1.0, smoothstep(0.95, 0.2, r), uVig);
        col += (rand(vUv * 913.0 + fract(uTime)) - 0.5) * 0.018;
        col = mix(col, vec3(1.8, 1.4, 2.2), uFlash);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  composer.addPass(fx);
  const output = new OutputPass();
  composer.addPass(output);

  // Shaders compile slowly on some GPUs (on Windows each one is translated to HLSL), and the
  // first frame waited on every program in turn: the page froze for seconds (about 7 s on an
  // Intel HD 530). Compile them all up front instead. With KHR_parallel_shader_compile the
  // browser compiles in the background and the page stays responsive; frames start once
  // they are done. Each material is compiled for the target it draws to, so the programs
  // match the ones rendering asks for: the scenes and passes draw into render targets, the
  // output pass draws to the screen. (Shadow depth programs still compile on the first frame.)
  await yieldToMain();
  const compiled = (() => {
    // The full-screen triangle the passes draw with (as three's FullScreenQuad builds it).
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3));
    tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 2, 0, 0, 2, 0], 2));
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const offscreen = new THREE.Scene();
    for (const m of [bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial, fx.material]) {
      offscreen.add(new THREE.Mesh(tri, m));
    }
    // OutputPass sets these defines on its first render (sRGB output, ACES tone mapping);
    // setting them now lets it compile here, and its first render then reuses the program.
    output.material.defines = { SRGB_TRANSFER: '', ACES_FILMIC_TONE_MAPPING: '' };
    const onscreen = new THREE.Scene().add(new THREE.Mesh(tri, output.material));
    renderer.setRenderTarget(rtB);
    const jobs = [renderer.compileAsync(sceneA, camera), renderer.compileAsync(sceneB, camB), renderer.compileAsync(offscreen, quadCam)];
    renderer.setRenderTarget(null);
    jobs.push(renderer.compileAsync(onscreen, quadCam));
    return Promise.all(jobs)
      .catch(() => {})
      .finally(() => tri.dispose());
  })();

  // Path curves
  const posCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k.pos)), false, 'centripetal');
  const lookCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k.look)), false, 'centripetal');
  const pToU = (p: number) => {
    for (let i = 0; i < KEYS.length - 1; i++) {
      if (p <= KEYS[i + 1].p) {
        const t = (p - KEYS[i].p) / (KEYS[i + 1].p - KEYS[i].p);
        return (i + t) / (KEYS.length - 1);
      }
    }
    return 1;
  };
  const fovAt = (p: number) => {
    for (let i = 0; i < KEYS.length - 1; i++) {
      if (p <= KEYS[i + 1].p) {
        const t = smooth(KEYS[i].p, KEYS[i + 1].p, p);
        return KEYS[i].fov + (KEYS[i + 1].fov - KEYS[i].fov) * t;
      }
    }
    return KEYS[KEYS.length - 1].fov;
  };

  // ---------------------------------------------------------------- state
  let target = 0;
  let progress = 0;
  const pointer = new THREE.Vector2();
  const pointerSmooth = new THREE.Vector2();
  let themeTarget = opts.theme === 'dark' ? 1 : 0;
  let themeMix = themeTarget;
  let width = 1;
  let height = 1;
  let aspect = 16 / 9;
  let running = false;
  let raf = 0;
  let last = performance.now();
  let time = 0;
  // Frames start once the shaders have compiled (see `compiled`).
  let warm = false;
  const loop = () => {
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  compiled.then(() => {
    warm = true;
    if (running) loop();
  });
  let resolveReady: () => void = () => {};
  const ready = new Promise<void>((res) => {
    resolveReady = res;
  });
  let firstFrame = true;
  let frameAcc = 0;
  let frameCount = 0;
  let adaptT = 0;

  const camPos = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const tmpColor = new THREE.Color();
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v3 = new THREE.Vector3();
  const s3 = new THREE.Vector3();

  function applyTheme() {
    const a = LOOKS.light;
    const b = LOOKS.dark;
    const t = themeMix;
    const mix = (x: number, y: number) => x + (y - x) * t;
    skyUniforms.uTop.value.copy(a.skyTop).lerp(b.skyTop, t);
    skyUniforms.uHorizon.value.copy(a.skyHorizon).lerp(b.skyHorizon, t);
    skyUniforms.uBottom.value.copy(a.skyBottom).lerp(b.skyBottom, t);
    skyUniforms.uStars.value = mix(a.stars, b.stars);
    skyUniforms.uSun.value = mix(a.sun, b.sun);
    const fog = sceneA.fog as THREE.FogExp2;
    fog.color.copy(a.fog).lerp(b.fog, t);
    fog.density = mix(a.fogDensity, b.fogDensity);
    hemi.color.copy(a.hemiSky).lerp(b.hemiSky, t);
    hemi.groundColor.copy(a.hemiGround).lerp(b.hemiGround, t);
    hemi.intensity = mix(a.hemi, b.hemi);
    key.color.copy(a.key).lerp(b.key, t);
    key.intensity = mix(a.keyInt, b.keyInt);
    key.position.copy(a.keyPos).lerp(b.keyPos, t);
    fill.intensity = mix(a.fill, b.fill);
    portalArea.intensity = mix(a.portalArea, b.portalArea);
    lavaFallLight.intensity = mix(a.lava, b.lava) * 0.4;
    matA.glow.emissiveIntensity = mix(a.glow, b.glow);
    matA.water.emissiveIntensity = mix(0.12, 0.6);
    heroLight.intensity = mix(0, 9);
    golemLight.intensity = mix(0, 5);
    bloom.strength = mix(a.bloom, b.bloom);
    bloom.threshold = mix(a.threshold, b.threshold);
    renderer.toneMappingExposure = mix(a.exposure, b.exposure);
    cloudMat.opacity = 0.92 * (1 - t);
    clouds.visible = t < 0.98;
    pUniforms.uNight.value = t;
    halo.material.opacity = 0.1 + 0.16 * t;
    tmpColor.copy(a.fog).lerp(b.fog, t);
    sceneA.background = sceneA.background instanceof THREE.Color ? sceneA.background.copy(tmpColor) : tmpColor.clone();
  }
  applyTheme();

  function resize(w: number, h: number) {
    width = Math.max(1, w);
    height = Math.max(1, h);
    aspect = width / height;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(dpr);
    composer.setSize(width, height);
    bloom.setSize(Math.round(width * dpr * 0.5), Math.round(height * dpr * 0.5));
    renderer.getDrawingBufferSize(drawSize);
    portalUniforms.uRes.value.copy(drawSize);
    rtB.setSize(Math.max(2, Math.round(drawSize.x * rtScale)), Math.max(2, Math.round(drawSize.y * rtScale)));
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  function updateCamera(dt: number) {
    progress += (target - progress) * Math.min(1, dt * 6);
    if (Math.abs(target - progress) < 0.0002) progress = target;
    const p = progress;
    pointerSmooth.lerp(pointer, Math.min(1, dt * 2.5));
    const u = pToU(p);
    posCurve.getPoint(u, camPos);
    lookCurve.getPoint(u, lookAt);
    const portrait = aspect < 0.9;
    const sway = 1 - smooth(0, 0.45, p);
    if (portrait) {
      // Phones: pull back, widen the lens and lift the aim so the world sits under the headline.
      camPos.z += 4.5 * sway;
      camPos.x += 1.4 * sway;
      lookAt.x += 1.5 * sway;
      lookAt.y += 3.2 * sway;
    }
    camPos.x += pointerSmooth.x * 0.45 * sway + Math.sin(time * 0.21) * 0.1 * sway;
    camPos.y += pointerSmooth.y * 0.25 * sway + Math.sin(time * 0.29) * 0.06 * sway;
    camera.position.copy(camPos);
    camera.lookAt(lookAt);
    const fov = fovAt(p) + (portrait ? 14 : 0) * (0.4 + 0.6 * sway);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    // Flash and aberration around the moment the camera crosses the portal.
    const cross = Math.exp(-Math.pow((camera.position.z - 0.2) / 1.6, 2));
    fxUniforms.uFlash.value = cross * 0.55;
    fxUniforms.uAb.value = cross;
    portalUniforms.uFade.value = smooth(4, 1.2, camera.position.z);
  }

  function animate(dt: number) {
    time += dt;
    skyUniforms.uTime.value = time;
    portalUniforms.uTime.value = time;
    pUniforms.uTime.value = time;
    lakeUniforms.uTime.value = time;
    fxUniforms.uTime.value = time;
    for (const a of actors) a.update(time);
    islandTL.position.y = 13 + Math.sin(time * 0.5) * 0.25;
    islandTR.position.y = 15 + Math.sin(time * 0.42 + 2) * 0.2;
    islandFar.position.y = 19 + Math.sin(time * 0.37 + 1) * 0.3;
    islandFar2.position.y = 22 + Math.sin(time * 0.33 + 4) * 0.3;
    waterTex.offset.y = (waterTex.offset.y + dt * 1.6) % 1;
    const lavaPulse = 0.85 + Math.sin(time * 2.1) * 0.08 + Math.sin(time * 5.3) * 0.04;
    const L = LOOKS;
    const mixT = (x: number, y: number) => x + (y - x) * themeMix;
    matA.lava.emissiveIntensity = mixT(L.light.lavaGlow, L.dark.lavaGlow) * lavaPulse;
    lavaLight.intensity = mixT(L.light.lava, L.dark.lava) * lavaPulse;
    portalPoint.intensity = mixT(L.light.portalPoint, L.dark.portalPoint) * (0.92 + Math.sin(time * 1.3) * 0.08);
    // Cubes and birds beyond the portal.
    for (let i = 0; i < CUBES; i++) {
      const c = cubeData[i];
      v3.set(c.x + Math.sin(time * 0.1 + c.phase) * 1.2, c.y + Math.sin(time * 0.35 + c.phase) * 0.4, c.z);
      e.set(0, Math.sin(time * 0.2 + c.phase) * 0.12 + c.spin * time, 0);
      q.setFromEuler(e);
      s3.set(c.sx, c.sy, c.sz);
      m4.compose(v3, q, s3);
      cubeMesh.setMatrixAt(i, m4);
    }
    cubeMesh.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < BIRDS; i++) {
      const a = time * (0.12 + i * 0.01) + i * 0.7;
      v3.set(Math.cos(a) * (14 + i * 1.5), 14 + Math.sin(a * 1.7 + i) * 3 + i * 0.6, -58 + Math.sin(a) * (10 + i));
      e.set(0, -a, Math.sin(time * 9 + i) * 0.5);
      q.setFromEuler(e);
      s3.set(1, 1, 1);
      m4.compose(v3, q, s3);
      birdMesh.setMatrixAt(i, m4);
    }
    birdMesh.instanceMatrix.needsUpdate = true;
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (Math.abs(themeTarget - themeMix) > 0.001) {
      themeMix += (themeTarget - themeMix) * Math.min(1, dt * 3.5);
      applyTheme();
    }
    updateCamera(dt);
    animate(dt);
    pUniforms.uScale.value = drawSize.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    const inside = camera.position.z < 0.45;
    if (!inside) {
      const s = 1 + (PORTAL_WIDE - 1) * smooth(1.2, 9, camera.position.z);
      camB.position.copy(camera.position);
      camB.quaternion.copy(camera.quaternion);
      camB.aspect = camera.aspect;
      camB.fov = THREE.MathUtils.radToDeg(2 * Math.atan(s * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)));
      camB.updateProjectionMatrix();
      // Magnify around the portal's centre: shift the lookup so that point keeps its true direction.
      v3.copy(portalCenter).project(camera);
      portalUniforms.uShift.value.set(v3.x * 0.5 * (1 - 1 / s), v3.y * 0.5 * (1 - 1 / s));
      renderer.setRenderTarget(rtB);
      renderer.render(sceneB, camB);
      renderer.setRenderTarget(null);
      renderPass.scene = sceneA;
      renderer.shadowMap.autoUpdate = true;
    } else {
      renderPass.scene = sceneB;
      renderer.shadowMap.autoUpdate = false;
    }
    composer.render(dt);
    if (firstFrame) {
      firstFrame = false;
      resolveReady();
    }
    // Dynamic resolution: trade sharpness for a steady frame rate on slower GPUs.
    frameAcc += dt;
    frameCount++;
    adaptT += dt;
    if (adaptT > 2 && frameCount > 30) {
      const avg = frameAcc / frameCount;
      let next = dpr;
      if (avg > 0.026 && dpr > 0.7) next = Math.max(0.7, dpr - 0.15);
      else if (avg < 0.014 && dpr < maxDpr) next = Math.min(maxDpr, dpr + 0.1);
      if (next !== dpr) {
        dpr = next;
        resize(width, height);
      }
      frameAcc = 0;
      frameCount = 0;
      adaptT = 0;
    }
  }

  return {
    ready,
    setProgress(p) {
      target = Math.min(1, Math.max(0, p));
    },
    setPointer(x, y) {
      pointer.set(x, y);
    },
    setTheme(theme, instant) {
      themeTarget = theme === 'dark' ? 1 : 0;
      if (instant) {
        themeMix = themeTarget;
        applyTheme();
      }
    },
    resize,
    start() {
      if (running) return;
      running = true;
      if (warm) loop();
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      const seen = new Set<unknown>();
      const disposeObject = (o: THREE.Object3D) => {
        o.traverse((n) => {
          const mesh = n as THREE.Mesh;
          if (mesh.geometry && !seen.has(mesh.geometry)) {
            seen.add(mesh.geometry);
            mesh.geometry.dispose();
          }
        });
      };
      disposeObject(sceneA);
      disposeObject(sceneB);
      for (const a of actors) a.geometries.forEach((g) => g.dispose());
      disposables.forEach((d) => d.dispose());
      composer.dispose();
      bloom.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
