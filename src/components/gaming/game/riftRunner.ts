// RIFT RUNNER: a three.js arcade shooter built for the /services/game-development page.
// Pick a ship, fly down the rift, shoot drones, crystals and hunters, thread
// the laser fences, draft an upgrade after every wave and beat the Warden at
// the end of each of the three sectors to seal the rift. Loaded on demand;
// the React side (Arcade.tsx) owns the menus and HUD, this module owns the
// simulation and rendering.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createAudio } from './audio';
import { PERKS, PERK_BY_ID, SECTORS, SHIPS, VICTORY_WAVE, WAVES_PER_SECTOR, sectorOf, type PerkId, type Ship, type ShipId } from './loadout';

export type GameState = 'attract' | 'playing' | 'paused' | 'draft' | 'over' | 'won';
export type PowerKind = 'rapid' | 'spread';
export type Hud = {
  score: number;
  mult: number;
  combo: number;
  hull: number;
  hullMax: number;
  nova: number;
  wave: number;
  sector: number;
  boss: number | null;
  power: PowerKind | null;
  powerLeft: number;
  /** null without the Deflector upgrade, otherwise its charge from 0 to 1 (1 = ready). */
  shield: number | null;
};
export type RunStats = { score: number; wave: number; kills: number; maxCombo: number; accuracy: number; seconds: number };
export type BannerTone = 'wave' | 'warn' | 'pickup';
export type DraftOffer = { wave: number; options: { id: PerkId; level: number }[] };
export type Callbacks = {
  onHud(h: Hud): void;
  onState(s: GameState): void;
  onBanner(title: string, sub: string | undefined, tone: BannerTone): void;
  onGameOver(stats: RunStats): void;
  /** A wave was cleared: offer upgrades until choosePerk() is called. */
  onDraft(offer: DraftOffer): void;
  /** The third sector's Warden fell. */
  onVictory(stats: RunStats): void;
  onBossDown(): void;
};
export type RiftRunner = {
  start(ship?: ShipId): void;
  /** Show a ship on the title screen without starting a run. */
  previewShip(ship: ShipId): void;
  choosePerk(id: PerkId): void;
  continueEndless(): void;
  pause(): void;
  resume(): void;
  quit(): void;
  setVisible(v: boolean): void;
  setMuted(m: boolean): void;
  nova(): void;
  resize(): void;
  dispose(): void;
  getState(): GameState;
};

// ------------------------------------------------------------------ constants
const BX = 7.2;
const Y_MIN = 0.55;
const Y_MAX = 5.4;
const SPAWN_Z = -128;
const KILL_Z = 14;
const PLAYER_R = 0.55;
const HDR = (hex: number, k: number) => new THREE.Color(hex).multiplyScalar(k);
const C = {
  neon: 0xa020f0,
  electric: 0x8000ff,
  bright: 0x9b30ff,
  deep: 0x4b0082,
  violet: 0x1a0633,
  glow: 0xc000ff,
  bg: 0x080808,
  lilac: 0xe2c6ff,
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

// Faceted rim-lit material that works for plain and instanced meshes; the
// instance colour's red channel drives a white hit-flash.
function rimMaterial(base: number, rim: THREE.Color, power = 2.2) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uBase: { value: new THREE.Color(base) },
      uRim: { value: rim },
      uPow: { value: power },
      uFogColor: { value: new THREE.Color(C.bg) },
      uFogNear: { value: 70 },
      uFogFar: { value: 128 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      varying vec3 vFlash;
      varying float vDepth;
      void main() {
        vec4 p = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        vec4 mv = modelViewMatrix * p;
        vPos = mv.xyz;
        vDepth = -mv.z;
        #ifdef USE_INSTANCING_COLOR
          vFlash = instanceColor;
        #else
          vFlash = vec3(0.0);
        #endif
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBase;
      uniform vec3 uRim;
      uniform float uPow;
      uniform vec3 uFogColor;
      uniform float uFogNear;
      uniform float uFogFar;
      varying vec3 vPos;
      varying vec3 vFlash;
      varying float vDepth;
      void main() {
        vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
        vec3 v = normalize(-vPos);
        float f = pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), uPow);
        float l = clamp(dot(n, normalize(vec3(0.35, 0.85, 0.4))), 0.0, 1.0);
        vec3 col = uBase * (0.3 + 0.9 * l) + uRim * (0.12 + f);
        col = mix(col, vec3(5.0, 4.2, 6.0), clamp(vFlash.r, 0.0, 1.0));
        col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, vDepth));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function jaggedGeometry(radius: number, detail: number, seed: number) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = Math.sin(v.x * 3.1 + seed) * Math.sin(v.y * 2.7 + seed * 2.1) * Math.sin(v.z * 3.3 - seed);
    v.multiplyScalar(1 + n * 0.32);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function glowTexture() {
  const s = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = s;
  const ctx = cv.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(cv);
}

// Segment (a->b) vs sphere (c, r)
function segHitsSphere(ax: number, ay: number, az: number, bx: number, by: number, bz: number, cx: number, cy: number, cz: number, r: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len2 = dx * dx + dy * dy + dz * dz || 1e-6;
  let t = ((cx - ax) * dx + (cy - ay) * dy + (cz - az) * dz) / len2;
  t = clamp(t, 0, 1);
  const px = ax + dx * t - cx;
  const py = ay + dy * t - cy;
  const pz = az + dz * t - cz;
  return px * px + py * py + pz * pz <= r * r;
}

type EnemyKind = 'drone' | 'crystal' | 'hunter';
type Enemy = {
  kind: EnemyKind;
  alive: boolean;
  x: number;
  y: number;
  z: number;
  bx: number;
  by: number;
  vz: number;
  t: number;
  phase: number;
  ampX: number;
  ampY: number;
  freq: number;
  hp: number;
  r: number;
  scale: number;
  fireCd: number;
  shooter: boolean;
  flash: number;
  rx: number;
  ry: number;
  rz: number;
  spin: number;
  hold: number;
};
type PickupKind = 'repair' | 'rapid' | 'spread' | 'nova';
type Pickup = { alive: boolean; kind: PickupKind; x: number; y: number; z: number; t: number };
type Shot = {
  alive: boolean;
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  pz: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  dmg: number;
  /** Enemies this shot can still pass through. */
  pierce: number;
  /** The enemy it just passed through, so it is not hit twice. */
  ignore: Enemy | null;
};
type Missile = { alive: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; target: Enemy | null; boss: boolean };
/** A wall of laser beams with one gap, rushing down the lane. */
type Fence = { alive: boolean; z: number; vertical: boolean; gap: number; gapW: number; lit: boolean; passed: boolean };
type Palette = { floor: THREE.Color; horizon: THREE.Color; sunTop: THREE.Color; sunBot: THREE.Color; ring: THREE.Color; ridge: THREE.Color; hemi: THREE.Color; streak: THREE.Color };

const newShot = (): Shot => ({ alive: false, x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0, vx: 0, vy: 0, vz: 0, life: 0, dmg: 1, pierce: 0, ignore: null });
const KINDS: EnemyKind[] = ['drone', 'crystal', 'hunter'];
const WAVE_SECONDS = 24;
const FENCE_SPAWN_Z = -135;
const FENCE_LIGHT_Z = -72;

export function createRiftRunner(canvas: HTMLCanvasElement, cb: Callbacks, opts: { lowPower: boolean }): RiftRunner {
  const lowPower = opts.lowPower;
  const audio = createAudio();

  // ---------------------------------------------------------------- renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5));
  renderer.setClearColor(C.bg, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  // A scene background (rather than only the renderer clear colour) makes three clear the composer's
  // linear render target with a linear value. RenderPass's own clear reuses the value left by the last
  // pass, which drew to the screen in sRGB, and that lifted the sky to a flat grey.
  scene.background = new THREE.Color(C.bg);
  scene.fog = new THREE.Fog(C.bg, 70, 150);
  const camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 600);
  camera.position.set(0, 3, 9);

  const hemi = new THREE.HemisphereLight(0x9b30ff, 0x080808, 1.1);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xe6d6ff, 2.2);
  key.position.set(3, 7, 6);
  scene.add(key);
  const shipLight = new THREE.PointLight(C.glow, 6, 8, 2);
  scene.add(shipLight);

  const glowTex = glowTexture();
  const disposables: { dispose(): void }[] = [glowTex];
  const track = <T extends { dispose(): void }>(x: T) => {
    disposables.push(x);
    return x;
  };

  // ---------------------------------------------------------------- world: floor grid
  const floorMat = track(
    new THREE.ShaderMaterial({
      uniforms: { uOffset: { value: 0 }, uColor: { value: HDR(C.neon, 1) }, uPulse: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOffset;
        uniform vec3 uColor;
        uniform float uPulse;
        varying vec3 vWorld;
        void main() {
          vec2 g = vec2(vWorld.x, vWorld.z + uOffset) / 4.0;
          vec2 grid = abs(fract(g - 0.5) - 0.5) / fwidth(g);
          float line = 1.0 - min(min(grid.x, grid.y), 1.0);
          float far = 1.0 - smoothstep(20.0, 150.0, -vWorld.z);
          float near = smoothstep(16.0, 4.0, vWorld.z);
          float lane = exp(-abs(vWorld.x) * 0.06);
          vec3 col = uColor * line * (1.6 + uPulse * 2.0) * far * near * (0.55 + lane);
          col += vec3(0.05, 0.0, 0.1) * far * lane;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
  );
  const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(320, 320)), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.6, -130);
  scene.add(floor);

  // ---------------------------------------------------------------- world: sky dome
  // Deep violet at the horizon fading to black overhead, so the sun and ridges sit in a lit band.
  const skyMat = track(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { uHorizon: { value: HDR(C.deep, 0.55) }, uTop: { value: new THREE.Color(C.bg) } },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vDir = w.xyz - cameraPosition;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uHorizon;
        uniform vec3 uTop;
        varying vec3 vDir;
        void main() {
          float h = normalize(vDir).y;
          vec3 col = mix(uHorizon, uTop, smoothstep(-0.04, 0.4, h));
          col += uHorizon * 0.6 * exp(-abs(h) * 28.0);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
  );
  const sky = new THREE.Mesh(track(new THREE.SphereGeometry(480, 32, 16)), skyMat);
  sky.renderOrder = -1;
  scene.add(sky);

  // ---------------------------------------------------------------- world: sun + rings
  const sunMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      fog: false,
      uniforms: { uTime: { value: 0 }, uTop: { value: new THREE.Color(0.95, 0.5, 1.25) }, uBot: { value: new THREE.Color(0.5, 0.0, 1.05) } },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uTop;
        uniform vec3 uBot;
        varying vec2 vUv;
        void main() {
          vec2 c = vUv - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float y = vUv.y;
          // synthwave cut lines, thicker toward the bottom, drifting down
          float band = fract(y * 14.0 + uTime * 0.35);
          float cutW = smoothstep(0.62, 0.15, y) * 0.55;
          if (y < 0.62 && band < cutW) discard;
          vec3 col = mix(uBot, uTop, smoothstep(0.05, 0.95, y));
          col *= smoothstep(0.5, 0.46, d);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
  );
  const sun = new THREE.Mesh(track(new THREE.CircleGeometry(40, 64)), sunMat);
  sun.position.set(0, 20, -300);
  scene.add(sun);
  const ringMat = track(new THREE.MeshBasicMaterial({ color: HDR(C.glow, 1.25), fog: false }));
  const ring1 = new THREE.Mesh(track(new THREE.TorusGeometry(52, 0.45, 8, 120)), ringMat);
  ring1.position.copy(sun.position);
  scene.add(ring1);
  const ring2 = new THREE.Mesh(track(new THREE.TorusGeometry(60, 0.18, 6, 120, Math.PI * 1.4)), ringMat);
  ring2.position.copy(sun.position);
  scene.add(ring2);

  // ---------------------------------------------------------------- world: wireframe ridges
  const ridgeGeo = track(new THREE.PlaneGeometry(420, 70, 70, 12));
  {
    const p = ridgeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const edge = Math.max(0, Math.abs(x) - 24);
      const h = edge * 0.32 * (0.6 + 0.4 * Math.sin(x * 0.11 + y * 0.2) * Math.cos(x * 0.05 - y * 0.13)) * smoothstepJS(-35, 20, y);
      p.setZ(i, h + Math.random() * edge * 0.04);
    }
    ridgeGeo.computeVertexNormals();
  }
  function smoothstepJS(a: number, b: number, x: number) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  const ridgeFill = new THREE.Mesh(
    ridgeGeo,
    track(new THREE.MeshBasicMaterial({ color: 0x07030c, fog: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })),
  );
  const ridgeWireMat = track(new THREE.MeshBasicMaterial({ color: HDR(C.electric, 0.9), wireframe: true, fog: false }));
  const ridgeWire = new THREE.Mesh(ridgeGeo, ridgeWireMat);
  for (const mesh of [ridgeFill, ridgeWire]) {
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(0, -1.7, -205);
    scene.add(mesh);
  }

  // ---------------------------------------------------------------- world: pylons
  const PYLONS = 36;
  const pylonMat = track(rimMaterial(0x0a0612, HDR(C.neon, 1.15), 3.6));
  const pylonGeo = track(new THREE.BoxGeometry(1.3, 1, 1.3));
  const pylons = new THREE.InstancedMesh(pylonGeo, pylonMat, PYLONS);
  const pylonData = Array.from({ length: PYLONS }, (_, i) => ({
    x: (i % 2 ? 1 : -1) * rnd(13, 22),
    z: -((i / 2) | 0) * 11.5 - rnd(0, 6),
    h: rnd(3, 18),
  }));
  scene.add(pylons);

  // ---------------------------------------------------------------- world: speed streaks
  const STREAKS = lowPower ? 90 : 200;
  const streakPos = new Float32Array(STREAKS * 6);
  const streakData = Array.from({ length: STREAKS }, () => {
    const a = Math.random() * Math.PI * 2;
    const r = rnd(10, 34);
    return { x: Math.cos(a) * r, y: 2.5 + Math.sin(a) * r * 0.6, z: rnd(-160, 10) };
  });
  const streakGeo = track(new THREE.BufferGeometry());
  streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
  const streakMat = track(
    new THREE.LineBasicMaterial({ color: HDR(C.lilac, 1.3), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  const streaks = new THREE.LineSegments(streakGeo, streakMat);
  streaks.frustumCulled = false;
  scene.add(streaks);

  // ---------------------------------------------------------------- particles
  const PCAP = lowPower ? 1800 : 4200;
  const pPos = new Float32Array(PCAP * 3);
  const pCol = new Float32Array(PCAP * 3);
  const pSize = new Float32Array(PCAP);
  const pAlpha = new Float32Array(PCAP);
  const pVel = new Float32Array(PCAP * 3);
  const pLife = new Float32Array(PCAP);
  const pMax = new Float32Array(PCAP);
  const pDrag = new Float32Array(PCAP);
  const pBase = new Float32Array(PCAP);
  let pNext = 0;
  const pGeo = track(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('aColor', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
  pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1));
  const pMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uPixel: { value: renderer.getPixelRatio() } },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixel;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixel * (70.0 / max(1.0, -mv.z));
          vColor = aColor;
          vAlpha = aAlpha;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor, a * a * vAlpha);
        }
      `,
    }),
  );
  const particles = new THREE.Points(pGeo, pMat);
  particles.frustumCulled = false;
  scene.add(particles);

  function emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, col: THREE.Color, drag = 2) {
    const i = pNext;
    pNext = (pNext + 1) % PCAP;
    pPos[i * 3] = x;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = z;
    pVel[i * 3] = vx;
    pVel[i * 3 + 1] = vy;
    pVel[i * 3 + 2] = vz;
    pCol[i * 3] = col.r;
    pCol[i * 3 + 1] = col.g;
    pCol[i * 3 + 2] = col.b;
    pLife[i] = life;
    pMax[i] = life;
    pBase[i] = size;
    pSize[i] = size;
    pAlpha[i] = 1;
    pDrag[i] = drag;
  }

  // Shockwave rings
  const RINGS = 14;
  const ringGeo = track(new THREE.RingGeometry(0.85, 1, 48));
  const rings = Array.from({ length: RINGS }, () => {
    const mat = track(
      new THREE.MeshBasicMaterial({ color: HDR(C.glow, 3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    );
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, mat, life: 0, max: 1, size: 1 };
  });
  let ringNext = 0;
  function shockwave(x: number, y: number, z: number, size: number, col: THREE.Color, life = 0.45) {
    const r = rings[ringNext];
    ringNext = (ringNext + 1) % RINGS;
    r.mesh.position.set(x, y, z);
    r.mat.color.copy(col);
    r.life = life;
    r.max = life;
    r.size = size;
    r.mesh.visible = true;
  }

  const WHITE = HDR(0xffffff, 3.2);
  const PURPLES = [HDR(C.glow, 3.4), HDR(C.bright, 3), HDR(C.electric, 3.4), HDR(C.lilac, 2.6)];
  function explode(x: number, y: number, z: number, power: number, tint = PURPLES[0]) {
    const n = Math.round((lowPower ? 10 : 18) * power + 8);
    for (let i = 0; i < n; i++) {
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const sp = rnd(5, 16) * Math.sqrt(power);
      const col = i % 4 === 0 ? WHITE : i % 3 === 0 ? tint : PURPLES[i % PURPLES.length];
      emit(x, y, z, Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp + 6, rnd(0.35, 0.9), rnd(0.5, 1.5) * Math.pow(power, 0.35), col, 2.6);
    }
    shockwave(x, y, z, 2.6 * power, tint);
    shake = Math.min(1.2, shake + 0.12 * power);
  }

  // ---------------------------------------------------------------- player ship
  const ship = new THREE.Group();
  const hullMat = track(new THREE.MeshStandardMaterial({ color: 0x4a3a70, metalness: 0.55, roughness: 0.32, emissive: 0x1e0a38 }));
  const body = new THREE.Mesh(track(new THREE.ConeGeometry(0.3, 1.9, 6)), hullMat);
  body.rotation.x = -Math.PI / 2;
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.55);
  wingShape.lineTo(1.45, -0.5);
  wingShape.lineTo(1.12, -0.72);
  wingShape.lineTo(0.28, -0.46);
  wingShape.lineTo(-0.28, -0.46);
  wingShape.lineTo(-1.12, -0.72);
  wingShape.lineTo(-1.45, -0.5);
  wingShape.closePath();
  const wingGeo = track(new THREE.ExtrudeGeometry(wingShape, { depth: 0.07, bevelEnabled: false }));
  wingGeo.rotateX(-Math.PI / 2);
  wingGeo.translate(0, -0.04, 0.1);
  const wings = new THREE.Mesh(wingGeo, hullMat);
  const edgeMat = track(new THREE.LineBasicMaterial({ color: HDR(C.glow, 4.5) }));
  const wingEdges = new THREE.LineSegments(track(new THREE.EdgesGeometry(wingGeo, 25)), edgeMat);
  const canopy = new THREE.Mesh(track(new THREE.SphereGeometry(0.16, 12, 8)), track(new THREE.MeshBasicMaterial({ color: HDR(C.lilac, 2.2) })));
  canopy.scale.set(1, 0.6, 2.2);
  canopy.position.set(0, 0.13, -0.15);
  const finGeo = track(new THREE.BoxGeometry(0.04, 0.38, 0.42));
  const finL = new THREE.Mesh(finGeo, hullMat);
  finL.position.set(-0.32, 0.17, 0.45);
  finL.rotation.z = 0.35;
  const finR = finL.clone();
  finR.position.x = 0.32;
  finR.rotation.z = -0.35;
  const engineMat = track(new THREE.SpriteMaterial({ map: glowTex, color: HDR(C.glow, 4), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  const engL = new THREE.Sprite(engineMat);
  engL.position.set(-0.2, 0, 0.85);
  engL.scale.setScalar(0.9);
  const engR = engL.clone();
  engR.position.x = 0.2;
  ship.add(body, wings, wingEdges, canopy, finL, finR, engL, engR);
  ship.scale.setScalar(1.25);
  scene.add(ship);

  // Deflector bubble (the Deflector upgrade)
  const shieldMat = track(
    new THREE.MeshBasicMaterial({ color: HDR(0xd9b8ff, 1.4), wireframe: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  const shieldMesh = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.35, 1)), shieldMat);
  shieldMesh.scale.set(1.25, 0.8, 1.35);
  shieldMesh.visible = false;
  scene.add(shieldMesh);

  // ---------------------------------------------------------------- bullets
  const SHOTS = 280;
  const shotGeo = track(new THREE.BoxGeometry(0.09, 0.09, 1.5));
  const shotMat = track(new THREE.MeshBasicMaterial({ color: HDR(0xeeddff, 4) }));
  const shotMesh = new THREE.InstancedMesh(shotGeo, shotMat, SHOTS);
  shotMesh.frustumCulled = false;
  scene.add(shotMesh);
  const shots: Shot[] = Array.from({ length: SHOTS }, newShot);

  const ESHOTS = 420;
  const eshotGeo = track(new THREE.IcosahedronGeometry(0.24, 1));
  const eshotMesh = new THREE.InstancedMesh(eshotGeo, track(new THREE.MeshBasicMaterial({ color: HDR(C.glow, 5) })), ESHOTS);
  eshotMesh.frustumCulled = false;
  scene.add(eshotMesh);
  const eshots: Shot[] = Array.from({ length: ESHOTS }, newShot);

  // Seeker missiles
  const MISSILES = 24;
  const missileGeo = track(new THREE.OctahedronGeometry(0.2, 0));
  missileGeo.scale(0.75, 0.75, 2.4);
  const missileMesh = new THREE.InstancedMesh(missileGeo, track(new THREE.MeshBasicMaterial({ color: HDR(0xff7af5, 5) })), MISSILES);
  missileMesh.frustumCulled = false;
  missileMesh.count = 0;
  scene.add(missileMesh);
  const missiles: Missile[] = Array.from({ length: MISSILES }, () => ({ alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, target: null, boss: false }));

  // Laser fences: one instanced mesh of glowing bars; the instance colour carries the charge level.
  const FENCES = 2;
  const FENCE_BARS = 18;
  const fenceMesh = new THREE.InstancedMesh(
    track(new THREE.BoxGeometry(1, 1, 1)),
    track(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })),
    FENCES * FENCE_BARS,
  );
  fenceMesh.frustumCulled = false;
  fenceMesh.setColorAt(0, new THREE.Color(0, 0, 0));
  fenceMesh.count = 0;
  scene.add(fenceMesh);
  const fences: Fence[] = Array.from({ length: FENCES }, () => ({ alive: false, z: 0, vertical: true, gap: 0, gapW: 3, lit: false, passed: false }));
  const FENCE_DIM = HDR(0xff4fd8, 0.4);
  const FENCE_LIT = HDR(0xff6ae6, 1.5);
  const FENCE_RAIL = HDR(0xff4fd8, 1.1);
  const eshotHalo = new THREE.InstancedMesh(
    track(new THREE.IcosahedronGeometry(0.42, 1)),
    track(new THREE.MeshBasicMaterial({ color: HDR(C.electric, 1.4), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })),
    ESHOTS,
  );
  eshotHalo.frustumCulled = false;
  scene.add(eshotHalo);

  // ---------------------------------------------------------------- enemies
  const CAP = { drone: 48, crystal: 40, hunter: 10 } as const;
  const droneGeo = track(new THREE.OctahedronGeometry(0.75, 0));
  droneGeo.scale(1, 0.55, 1.25);
  const droneMesh = new THREE.InstancedMesh(droneGeo, track(rimMaterial(0x3a2358, HDR(C.glow, 1.7), 3.0)), CAP.drone);
  const droneCore = new THREE.InstancedMesh(track(new THREE.SphereGeometry(0.2, 10, 8)), track(new THREE.MeshBasicMaterial({ color: HDR(C.lilac, 4) })), CAP.drone);
  const crystalGeo = track(jaggedGeometry(1, 1, 3.7));
  const crystalMesh = new THREE.InstancedMesh(crystalGeo, track(rimMaterial(0x33204f, HDR(C.electric, 1.8), 2.8)), CAP.crystal);
  const hunterGeo = track(new THREE.TorusGeometry(0.85, 0.16, 6, 16));
  const hunterMesh = new THREE.InstancedMesh(hunterGeo, track(rimMaterial(0x2a1640, HDR(0xff6bf0, 1.9), 2.4)), CAP.hunter);
  const hunterCore = new THREE.InstancedMesh(track(new THREE.OctahedronGeometry(0.42, 0)), track(rimMaterial(0x2a0a40, HDR(C.glow, 4), 1.4)), CAP.hunter);
  // Rim-shaded meshes carry a per-instance hit flash in their instance colour.
  const flashMeshes = new Set<THREE.InstancedMesh>([droneMesh, crystalMesh, hunterMesh, hunterCore]);
  const black = new THREE.Color(0, 0, 0);
  for (const m of [droneMesh, droneCore, crystalMesh, hunterMesh, hunterCore]) {
    m.frustumCulled = false;
    if (flashMeshes.has(m)) for (let i = 0; i < m.count; i++) m.setColorAt(i, black);
    m.count = 0;
    scene.add(m);
  }
  const makeEnemy = (kind: EnemyKind): Enemy => ({
    kind,
    alive: false,
    x: 0,
    y: 0,
    z: 0,
    bx: 0,
    by: 0,
    vz: 0,
    t: 0,
    phase: 0,
    ampX: 0,
    ampY: 0,
    freq: 0,
    hp: 1,
    r: 1,
    scale: 1,
    fireCd: 0,
    shooter: false,
    flash: 0,
    rx: 0,
    ry: 0,
    rz: 0,
    spin: 0,
    hold: 0,
  });
  const pools: Record<EnemyKind, Enemy[]> = {
    drone: Array.from({ length: CAP.drone }, () => makeEnemy('drone')),
    crystal: Array.from({ length: CAP.crystal }, () => makeEnemy('crystal')),
    hunter: Array.from({ length: CAP.hunter }, () => makeEnemy('hunter')),
  };
  const grab = (kind: EnemyKind) => pools[kind].find((e) => !e.alive) ?? null;

  // ---------------------------------------------------------------- boss
  const boss = new THREE.Group();
  const bossRingMat = track(rimMaterial(0x120820, HDR(C.glow, 3.5), 1.6));
  const bossRing = new THREE.Mesh(track(new THREE.TorusGeometry(3.6, 0.42, 8, 40)), bossRingMat);
  const bossRing2 = new THREE.Mesh(track(new THREE.TorusGeometry(2.6, 0.2, 6, 32)), track(rimMaterial(0x120820, HDR(C.electric, 3.2), 1.6)));
  const bossCoreMat = track(rimMaterial(0x2a0a45, HDR(0xff8cff, 3.5), 1.3));
  const bossCore = new THREE.Mesh(track(jaggedGeometry(1.5, 1, 9.1)), bossCoreMat);
  const turretGeo = track(new THREE.OctahedronGeometry(0.5, 0));
  const turrets: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const t = new THREE.Mesh(turretGeo, bossRingMat);
    turrets.push(t);
    boss.add(t);
  }
  const bossGlow = new THREE.Sprite(track(new THREE.SpriteMaterial({ map: glowTex, color: HDR(C.glow, 2.2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })));
  bossGlow.scale.setScalar(9);
  boss.add(bossRing, bossRing2, bossCore, bossGlow);
  boss.visible = false;
  scene.add(boss);
  const bossState = { active: false, hp: 0, max: 0, x: 0, y: 3, z: SPAWN_Z, t: 0, pattern: 0, patternT: 0, fireT: 0, angle: 0, rings: 0, dying: 0, flash: 0, count: 0 };

  // ---------------------------------------------------------------- pickups
  const PICKUPS = 8;
  const pickupGeo = track(new THREE.IcosahedronGeometry(0.5, 0));
  const pickupColors: Record<PickupKind, THREE.Color> = {
    repair: HDR(0xffffff, 3),
    rapid: HDR(C.bright, 3.5),
    spread: HDR(0xff7af5, 3.2),
    nova: HDR(C.electric, 4),
  };
  const pickupMeshes = (Object.keys(pickupColors) as PickupKind[]).reduce(
    (acc, kind) => {
      const mesh = new THREE.InstancedMesh(pickupGeo, track(rimMaterial(0x1a0a2a, pickupColors[kind], 1.2)), PICKUPS);
      mesh.frustumCulled = false;
      mesh.count = 0;
      scene.add(mesh);
      acc[kind] = mesh;
      return acc;
    },
    {} as Record<PickupKind, THREE.InstancedMesh>,
  );
  const pickups: Pickup[] = Array.from({ length: PICKUPS * 2 }, () => ({ alive: false, kind: 'repair' as PickupKind, x: 0, y: 0, z: 0, t: 0 }));

  // Nova shockwave
  const novaMat = track(
    new THREE.MeshBasicMaterial({ color: HDR(C.glow, 4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
  );
  const novaMesh = new THREE.Mesh(track(new THREE.SphereGeometry(1, 32, 16)), novaMat);
  novaMesh.visible = false;
  scene.add(novaMesh);
  let novaT = -1;

  // ---------------------------------------------------------------- post
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), lowPower ? 0.6 : 0.72, 0.38, 0.85);
  composer.addPass(bloom);
  const fx = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uAb: { value: 0 }, uHurt: { value: 0 }, uFlash: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float uAb;
      uniform float uHurt;
      uniform float uFlash;
      varying vec2 vUv;
      void main() {
        vec2 c = vUv - 0.5;
        float r = length(c);
        float k = (0.0015 + uAb * 0.01) * r;
        vec3 col = vec3(
          texture2D(tDiffuse, vUv + c * k * 4.0).r,
          texture2D(tDiffuse, vUv).g,
          texture2D(tDiffuse, vUv - c * k * 4.0).b
        );
        col *= mix(1.0, smoothstep(0.9, 0.3, r), 0.6);
        col = mix(col, vec3(1.4, 0.0, 1.0), uHurt * smoothstep(0.25, 0.75, r) * 0.65);
        col += vec3(0.8, 0.6, 1.0) * uFlash;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  composer.addPass(fx);
  composer.addPass(new OutputPass());

  // ---------------------------------------------------------------- game state
  let state: GameState = 'attract';
  let visible = false;
  let running = false;
  let raf = 0;
  let last = performance.now();
  let time = 0;
  let timeScale = 1;
  let shake = 0;
  let hurtFx = 0;
  let flashFx = 0;
  let worldOffset = 0;

  const player = { x: 0, y: 2.4, vx: 0, vy: 0, tx: 0, ty: 2.4, hull: 100, maxHull: 100, invuln: 0, fireCd: 0, alive: true, bank: 0 };
  const freshRun = () => ({
    score: 0,
    combo: 0,
    comboT: 0,
    maxCombo: 0,
    kills: 0,
    shots: 0,
    hits: 0,
    wave: 1,
    waveT: 0,
    spawnT: 1.4,
    nova: 0,
    power: null as PowerKind | null,
    powerT: 0,
    startedAt: time,
    deathT: 0,
    bossDue: false,
    bossDelay: 0,
    /** Counts down the quiet gap between the last spawn of a wave and the upgrade draft. */
    endT: 0,
    fenceT: 6,
    fenceSeen: false,
    endless: false,
    draft: [] as PerkId[],
  });
  const run = freshRun();
  let hudT = 0;

  // Loadout: the chosen ship and the upgrade levels drafted so far
  let craft: Ship = SHIPS[0];
  const perks = Object.fromEntries(PERKS.map((p) => [p.id, 0])) as Record<PerkId, number>;
  const shield = { ready: false, cd: 0, max: 14 };
  let seekerT = 0;

  const keys = new Set<string>();
  let pointerMode: 'mouse' | 'touch' | null = null;
  let touchLast: { x: number; y: number } | null = null;

  const speed = () => (state === 'playing' || state === 'draft' ? Math.min(74, 36 + (run.wave - 1) * 3.2) : 34);
  const mult = () => Math.min(8, 1 + Math.floor(run.combo / 4));
  const scoreMult = () => 1 + 0.25 * perks.bounty;
  const powerSeconds = () => (10 + 5 * perks.fuse) * craft.powerTime;
  const comboWindow = () => (perks.combo ? 3.8 : 2.4);
  const chargeNova = (amount: number) => {
    run.nova = Math.min(100, run.nova + amount * craft.novaGain * (1 + 0.4 * perks.capacitor));
  };

  // ---------------------------------------------------------------- sectors: palette shifts
  const PALETTES: Palette[] = [
    {
      floor: HDR(C.neon, 1),
      horizon: HDR(C.deep, 0.55),
      sunTop: new THREE.Color(0.95, 0.5, 1.25),
      sunBot: new THREE.Color(0.5, 0.0, 1.05),
      ring: HDR(C.glow, 1.25),
      ridge: HDR(C.electric, 0.9),
      hemi: new THREE.Color(0x9b30ff),
      streak: HDR(C.lilac, 1.3),
    },
    {
      floor: HDR(0xff2fb5, 1),
      horizon: HDR(0x6a0a4a, 0.6),
      sunTop: new THREE.Color(1.35, 0.62, 0.55),
      sunBot: new THREE.Color(1.0, 0.04, 0.6),
      ring: HDR(0xff4fd8, 1.25),
      ridge: HDR(0xff2f8f, 0.9),
      hemi: new THREE.Color(0xff4fb0),
      streak: HDR(0xffc6ec, 1.3),
    },
    {
      floor: HDR(0x5a6bff, 1.15),
      horizon: HDR(0x16207a, 0.62),
      sunTop: new THREE.Color(0.72, 1.05, 1.45),
      sunBot: new THREE.Color(0.32, 0.12, 1.15),
      ring: HDR(0x7a8cff, 1.3),
      ridge: HDR(0x4a5dff, 0.95),
      hemi: new THREE.Color(0x7a8cff),
      streak: HDR(0xc6d4ff, 1.3),
    },
  ];
  const palKeys = Object.keys(PALETTES[0]) as (keyof Palette)[];
  const pal = Object.fromEntries(palKeys.map((k) => [k, PALETTES[0][k].clone()])) as Palette;
  let palIndex = 0;

  function updatePalette(dt: number) {
    const target = PALETTES[palIndex];
    const k = 1 - Math.exp(-dt * 1.4);
    for (const key of palKeys) pal[key].lerp(target[key], k);
    (floorMat.uniforms.uColor.value as THREE.Color).copy(pal.floor);
    (skyMat.uniforms.uHorizon.value as THREE.Color).copy(pal.horizon);
    (sunMat.uniforms.uTop.value as THREE.Color).copy(pal.sunTop);
    (sunMat.uniforms.uBot.value as THREE.Color).copy(pal.sunBot);
    ringMat.color.copy(pal.ring);
    ridgeWireMat.color.copy(pal.ridge);
    hemi.color.copy(pal.hemi);
    streakMat.color.copy(pal.streak);
  }

  // ---------------------------------------------------------------- ships
  const SHIP_SCALE: Record<ShipId, [number, number, number]> = {
    striker: [1.25, 1.25, 1.25],
    phantom: [1.02, 1.1, 1.45],
    bastion: [1.55, 1.4, 1.15],
  };
  function applyShip(s: Ship) {
    craft = s;
    edgeMat.color.copy(HDR(s.color, 4.5));
    engineMat.color.copy(HDR(s.color, 4));
    shipLight.color.setHex(s.color);
    shotMat.color.copy(HDR(s.id === 'bastion' ? 0xfff0ff : s.id === 'phantom' ? 0xffd6f6 : 0xeeddff, s.id === 'bastion' ? 5 : 4));
    const [sx, sy, sz] = SHIP_SCALE[s.id];
    ship.scale.set(sx, sy, sz);
  }

  function setState(s: GameState) {
    state = s;
    cb.onState(s);
    canvas.style.cursor = s === 'playing' ? 'none' : 'default';
  }

  function clearWorld() {
    for (const k of KINDS) pools[k].forEach((e) => (e.alive = false));
    shots.forEach((s) => (s.alive = false));
    eshots.forEach((s) => (s.alive = false));
    missiles.forEach((m) => (m.alive = false));
    fences.forEach((f) => (f.alive = false));
    pickups.forEach((p) => (p.alive = false));
    bossState.active = false;
    bossState.dying = 0;
    boss.visible = false;
  }

  function resetRun() {
    clearWorld();
    for (const p of PERKS) perks[p.id] = 0;
    Object.assign(shield, { ready: false, cd: 0, max: 14 });
    seekerT = 0;
    Object.assign(player, { x: 0, y: 2.4, vx: 0, vy: 0, tx: 0, ty: 2.4, hull: craft.hull, maxHull: craft.hull, invuln: 1.2, fireCd: 0, alive: true, bank: 0 });
    Object.assign(run, freshRun());
    bossState.count = 0;
    palIndex = 0;
    timeScale = 1;
    ship.visible = true;
  }

  // ---------------------------------------------------------------- upgrades
  function draftOptions(): PerkId[] {
    const open = PERKS.filter((p) => perks[p.id] < p.max).map((p) => p.id);
    for (let i = open.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [open[i], open[j]] = [open[j], open[i]];
    }
    // Keep at least one offensive pick in every draft while there is one left.
    const picks = open.slice(0, 3);
    if (!picks.some((id) => PERK_BY_ID[id].kind === 'offense')) {
      const offense = open.find((id) => PERK_BY_ID[id].kind === 'offense');
      if (offense) picks[picks.length - 1] = offense;
    }
    return picks;
  }

  function applyPerk(id: PerkId) {
    perks[id] = Math.min(PERK_BY_ID[id].max, perks[id] + 1);
    if (id === 'plating') {
      player.maxHull += 25;
      player.hull = player.maxHull;
    } else if (id === 'shield') {
      shield.max = perks.shield >= 2 ? 8 : 14;
      shield.ready = true;
      shield.cd = 0;
    } else if (id === 'seeker') seekerT = 0.4;
  }

  // ---------------------------------------------------------------- waves, sectors, victory
  function sweepWorld() {
    for (const k of KINDS) {
      for (const e of pools[k]) {
        if (!e.alive) continue;
        explode(e.x, e.y, e.z, 0.6);
        e.alive = false;
      }
    }
    eshots.forEach((s) => {
      if (!s.alive) return;
      emit(s.x, s.y, s.z, 0, 0, 0, 0.4, 1, PURPLES[1]);
      s.alive = false;
    });
    missiles.forEach((m) => (m.alive = false));
    fences.forEach((f) => (f.alive = false));
    // Drops still on screen are banked rather than lost.
    pickups.forEach((p) => p.alive && collect(p, true));
  }

  function stats(): RunStats {
    return {
      score: run.score,
      wave: run.wave,
      kills: run.kills,
      maxCombo: run.maxCombo,
      accuracy: run.shots ? Math.min(1, run.hits / run.shots) : 0,
      seconds: time - run.startedAt,
    };
  }

  /** The quiet gap after a wave is over: clear the lane, then seal the rift or open the draft. */
  function endWave() {
    sweepWorld();
    if (run.wave === VICTORY_WAVE && !run.endless) {
      const bonus = 25000 + Math.round(player.hull) * 100;
      run.score += Math.round(bonus * scoreMult());
      audio.stopMusic();
      audio.victory();
      flashFx = 1;
      setState('won');
      cb.onVictory(stats());
      return;
    }
    run.draft = draftOptions();
    if (!run.draft.length) {
      nextWave();
      return;
    }
    setState('draft');
    cb.onDraft({ wave: run.wave, options: run.draft.map((id) => ({ id, level: perks[id] })) });
  }

  // ---------------------------------------------------------------- spawning
  function spawnDrone(x: number, y: number, zOff: number, pattern: number) {
    const e = grab('drone');
    if (!e) return;
    Object.assign(e, {
      alive: true,
      x,
      y,
      bx: x,
      by: y,
      z: SPAWN_Z - zOff,
      vz: 9 + Math.random() * 4,
      t: 0,
      phase: pattern * 0.7 + Math.random(),
      ampX: pattern === 3 ? 3.2 : rnd(0.5, 2),
      ampY: rnd(0.2, 0.9),
      freq: rnd(0.8, 1.6),
      hp: 2,
      r: 0.95,
      scale: 1,
      fireCd: rnd(0.6, 2.4),
      shooter: Math.random() < 0.55 + run.wave * 0.04,
      flash: 0,
      rx: 0,
      ry: 0,
      rz: 0,
      spin: rnd(1.5, 3),
    });
  }

  function spawnFormation() {
    const pattern = Math.floor(Math.random() * 4);
    const cx = rnd(-BX + 1.5, BX - 1.5);
    const cy = rnd(Y_MIN + 0.8, Y_MAX - 0.8);
    if (pattern === 0) spawnDrone(cx, cy, 0, 0);
    else if (pattern === 1) {
      spawnDrone(cx, cy, 0, 1);
      spawnDrone(clamp(cx - 1.8, -BX, BX), cy - 0.4, 4, 1);
      spawnDrone(clamp(cx + 1.8, -BX, BX), cy - 0.4, 4, 1);
    } else if (pattern === 2) {
      for (let i = 0; i < 4; i++) spawnDrone(-5.4 + i * 3.6, cy, i * 1.5, 2);
    } else {
      for (let i = 0; i < 5; i++) spawnDrone(0, cy, i * 5, 3);
    }
  }

  function spawnCrystal() {
    const e = grab('crystal');
    if (!e) return;
    const scale = rnd(0.8, 1.7);
    Object.assign(e, {
      alive: true,
      x: rnd(-BX - 1, BX + 1),
      y: rnd(Y_MIN, Y_MAX + 0.5),
      z: SPAWN_Z,
      vz: rnd(0, 6),
      t: 0,
      hp: Math.round(2 + scale * 2.2),
      r: scale * 1.05,
      scale,
      flash: 0,
      rx: Math.random() * 6,
      ry: Math.random() * 6,
      rz: Math.random() * 6,
      spin: rnd(0.4, 1.6),
      shooter: false,
    });
  }

  function spawnHunter() {
    const e = grab('hunter');
    if (!e) return;
    const x = rnd(-BX + 2, BX - 2);
    Object.assign(e, {
      alive: true,
      x,
      bx: x,
      y: rnd(1.5, Y_MAX - 0.6),
      by: 0,
      z: SPAWN_Z,
      vz: 46,
      t: 0,
      phase: Math.random() * 6,
      hp: 7 + run.wave,
      r: 1.15,
      scale: 1,
      fireCd: 1.2,
      flash: 0,
      hold: 7.5,
      rz: 0,
      spin: 2.5,
      shooter: true,
    });
  }

  function spawnBoss() {
    bossState.count += 1;
    bossState.active = true;
    bossState.max = 170 + (bossState.count - 1) * 140 + run.wave * 10;
    bossState.hp = bossState.max;
    bossState.x = 0;
    bossState.y = 3;
    bossState.z = SPAWN_Z - 20;
    bossState.t = 0;
    bossState.pattern = 0;
    bossState.patternT = 0;
    bossState.fireT = 1.5;
    bossState.dying = 0;
    boss.visible = true;
    cb.onBanner('Warning', 'The Warden has entered the rift', 'warn');
    audio.alarm();
  }

  function fireEnemy(x: number, y: number, z: number, vx: number, vy: number, vz: number) {
    const s = eshots.find((b) => !b.alive);
    if (!s) return;
    Object.assign(s, { alive: true, x, y, z, px: x, py: y, pz: z, vx, vy, vz, life: 8 });
  }

  function aimAt(x: number, y: number, z: number, sp: number, spread = 0) {
    const dx = player.x - x + rnd(-spread, spread);
    const dy = player.y - y + rnd(-spread, spread);
    const dz = 0 - z;
    const len = Math.hypot(dx, dy, dz) || 1;
    fireEnemy(x, y, z, (dx / len) * sp, (dy / len) * sp, (dz / len) * sp);
  }

  function dropPickup(x: number, y: number, z: number, chance: number, force?: PickupKind) {
    if (!force && Math.random() > chance) return;
    const p = pickups.find((q) => !q.alive);
    if (!p) return;
    let kind: PickupKind = force ?? 'repair';
    if (!force) {
      const r = Math.random();
      kind = r < 0.3 ? 'repair' : r < 0.6 ? 'rapid' : r < 0.85 ? 'spread' : 'nova';
    }
    Object.assign(p, { alive: true, kind, x: clamp(x, -BX, BX), y: clamp(y, Y_MIN, Y_MAX), z, t: 0 });
  }

  function kill(e: Enemy) {
    e.alive = false;
    const base = e.kind === 'drone' ? 100 : e.kind === 'crystal' ? 60 : 300;
    const power = e.kind === 'hunter' ? 2 : e.kind === 'crystal' ? 1.2 * e.scale : 1;
    explode(e.x, e.y, e.z, power, e.kind === 'hunter' ? HDR(0xff6bf0, 3.4) : undefined);
    audio.explode(e.kind === 'hunter');
    if (state !== 'playing') return;
    run.combo = run.comboT > 0 ? run.combo + 1 : 1;
    run.comboT = comboWindow();
    run.maxCombo = Math.max(run.maxCombo, run.combo);
    run.score += Math.round(base * mult() * scoreMult());
    run.kills += 1;
    chargeNova(e.kind === 'crystal' ? 3 : e.kind === 'hunter' ? 12 : 6);
    const luck = perks.magnet ? 1.5 : 1;
    dropPickup(e.x, e.y, e.z, (e.kind === 'hunter' ? 0.45 : e.kind === 'drone' ? 0.07 : 0.05) * luck);
  }

  function damagePlayer(amount: number) {
    if (state !== 'playing' || player.invuln > 0 || !player.alive) return;
    if (perks.shield && shield.ready) {
      // The deflector takes the hit.
      shield.ready = false;
      shield.cd = shield.max;
      player.invuln = 0.6;
      shake = Math.min(1.4, shake + 0.3);
      shockwave(player.x, player.y, 0, 3.4, HDR(0xd9b8ff, 3), 0.4);
      audio.shield();
      return;
    }
    player.hull = Math.max(0, player.hull - amount);
    player.invuln = 0.9;
    if (perks.combo) run.combo = Math.floor(run.combo / 2);
    else {
      run.combo = 0;
      run.comboT = 0;
    }
    hurtFx = 1;
    shake = Math.min(1.4, shake + 0.55);
    audio.hurt();
    explode(player.x, player.y, 0, 0.8, HDR(0xff6bf0, 3));
    if (player.hull <= 0) {
      player.alive = false;
      ship.visible = false;
      explode(player.x, player.y, 0, 3.5, WHITE);
      audio.explode(true);
      timeScale = 0.3;
      run.deathT = 1.4;
    }
  }

  function triggerNova() {
    if (state !== 'playing' || run.nova < 100 || !player.alive) return;
    run.nova = 0;
    novaT = 0;
    novaMesh.visible = true;
    flashFx = 1;
    shake = 1.4;
    audio.nova();
    for (const k of KINDS) {
      for (const e of pools[k]) if (e.alive && e.z > SPAWN_Z + 10) kill(e);
    }
    // The blast also shorts out any laser fence on screen.
    for (const f of fences) if (f.alive && f.z > SPAWN_Z) f.alive = false;
    eshots.forEach((s) => {
      if (s.alive) {
        emit(s.x, s.y, s.z, 0, 0, 0, 0.4, 1, PURPLES[1]);
        s.alive = false;
      }
    });
    if (bossState.active && bossState.dying === 0) damageBoss(bossState.max * 0.12);
  }

  function damageBoss(amount: number) {
    bossState.hp -= amount;
    bossState.flash = 1;
    if (bossState.hp <= 0 && bossState.dying === 0) {
      bossState.dying = 1.6;
      eshots.forEach((s) => (s.alive = false));
      fences.forEach((f) => (f.alive = false));
      const reward = Math.round(5000 * mult() * scoreMult());
      cb.onBanner('Warden down', `+${reward.toLocaleString()}`, 'wave');
      run.score += reward;
      run.kills += 1;
      run.nova = 100;
      cb.onBossDown();
    }
  }

  // ---------------------------------------------------------------- update
  const m4 = new THREE.Matrix4();
  const q4 = new THREE.Quaternion();
  const e4 = new THREE.Euler();
  const v4 = new THREE.Vector3();
  const s4 = new THREE.Vector3();
  const col4 = new THREE.Color();
  const colRail = new THREE.Color();
  const colPost = new THREE.Color();
  const FORWARD = new THREE.Vector3(0, 0, 1);

  /** The closest live enemy ahead of the ship, for seekers and the autopilot. */
  function nearestEnemy(): Enemy | null {
    let best: Enemy | null = null;
    let bestD = Infinity;
    for (const k of KINDS) {
      for (const e of pools[k]) {
        if (!e.alive || e.z > -3 || e.z < -105) continue;
        const d = Math.hypot(e.x - player.x, e.y - player.y) + -e.z * 0.15;
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
    }
    return best;
  }

  function launchMissile() {
    const m = missiles.find((x) => !x.alive);
    if (!m) return false;
    const target = nearestEnemy();
    const boss = !target && bossState.active && bossState.dying === 0 && bossState.z > -90;
    if (!target && !boss) return false;
    const side = Math.random() < 0.5 ? -1 : 1;
    Object.assign(m, { alive: true, x: player.x + side * 0.7, y: player.y + 0.1, z: -0.4, vx: side * 9, vy: 5, vz: -26, life: 2.6, target, boss });
    return true;
  }

  function updateMissiles(dt: number) {
    for (const m of missiles) {
      if (!m.alive) continue;
      m.life -= dt;
      if (m.life <= 0) {
        m.alive = false;
        continue;
      }
      if (m.boss && (!bossState.active || bossState.dying > 0)) m.boss = false;
      if (m.target && !m.target.alive) m.target = nearestEnemy();
      if (m.target || m.boss) {
        const tx = m.target ? m.target.x : bossState.x;
        const ty = m.target ? m.target.y : bossState.y;
        const tz = m.target ? m.target.z : bossState.z;
        const dx = tx - m.x;
        const dy = ty - m.y;
        const dz = tz - m.z;
        const len = Math.hypot(dx, dy, dz) || 1;
        const reach = m.target ? m.target.r + 0.8 : 2.8;
        if (len < reach) {
          m.alive = false;
          explode(m.x, m.y, m.z, 0.55, HDR(0xff7af5, 3));
          if (m.target) {
            m.target.hp -= 3;
            m.target.flash = 1;
            if (m.target.hp <= 0) kill(m.target);
            else audio.hit();
          } else damageBoss(3);
          continue;
        }
        const sp = 78;
        const steer = Math.min(1, dt * 5.5);
        m.vx += ((dx / len) * sp - m.vx) * steer;
        m.vy += ((dy / len) * sp - m.vy) * steer;
        m.vz += ((dz / len) * sp - m.vz) * steer;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.z += m.vz * dt;
      if (m.z < SPAWN_Z - 12 || m.z > KILL_Z) m.alive = false;
      if (!lowPower || Math.random() < 0.5) emit(m.x, m.y, m.z, rnd(-0.6, 0.6), rnd(-0.6, 0.6), rnd(-0.6, 0.6), 0.28, 0.55, PURPLES[2], 3);
    }
  }

  function updatePlayer(dt: number) {
    if (state === 'attract' || state === 'won' || (state === 'over' && player.alive)) {
      // Autopilot for the attract loop: chase the nearest target, weave.
      let near: Enemy | null = null;
      for (const e of pools.drone) if (e.alive && e.z < -10 && (!near || e.z > near.z)) near = e;
      for (const e of pools.crystal) if (e.alive && e.z < -10 && (!near || e.z > near.z)) near = e;
      player.tx = near ? clamp(near.x, -BX, BX) : Math.sin(time * 0.6) * 4;
      player.ty = near ? clamp(near.y, Y_MIN, Y_MAX) : 2.5 + Math.sin(time * 0.9) * 1.4;
    } else if (state === 'draft') {
      // Drift back to the centre of the lane while the upgrade is chosen.
      player.tx = Math.sin(time * 0.7) * 1.2;
      player.ty = 2.6 + Math.sin(time * 1.1) * 0.5;
    } else if (state === 'playing') {
      let kx = 0;
      let ky = 0;
      if (keys.has('arrowleft') || keys.has('a')) kx -= 1;
      if (keys.has('arrowright') || keys.has('d')) kx += 1;
      if (keys.has('arrowup') || keys.has('w')) ky += 1;
      if (keys.has('arrowdown') || keys.has('s')) ky -= 1;
      if (kx || ky) {
        pointerMode = null;
        player.tx = clamp(player.x + kx * 3.2, -BX, BX);
        player.ty = clamp(player.y + ky * 2.4, Y_MIN, Y_MAX);
      }
    }
    const k = state === 'playing' ? craft.agility : 3.5;
    const nx = player.x + (player.tx - player.x) * Math.min(1, dt * k);
    const ny = player.y + (player.ty - player.y) * Math.min(1, dt * k);
    player.vx = (nx - player.x) / Math.max(dt, 1e-4);
    player.vy = (ny - player.y) / Math.max(dt, 1e-4);
    player.x = nx;
    player.y = ny;
    player.bank += (clamp(-player.vx * 0.09, -0.9, 0.9) - player.bank) * Math.min(1, dt * 8);
    ship.position.set(player.x, player.y, 0);
    ship.rotation.set(clamp(player.vy * 0.04, -0.35, 0.35), clamp(-player.vx * 0.015, -0.2, 0.2), player.bank);
    if (player.invuln > 0) {
      player.invuln -= dt;
      ship.visible = player.alive && (state !== 'playing' || Math.floor(player.invuln * 18) % 2 === 0);
    } else ship.visible = player.alive;
    shipLight.position.set(player.x, player.y + 0.6, 0.8);
    const pulse = 0.85 + Math.sin(time * 40) * 0.15;
    engL.scale.setScalar(0.9 * pulse);
    engR.scale.setScalar(0.9 * pulse);

    // Exhaust
    if (player.alive && state !== 'over') {
      for (const ex of [-0.2, 0.2]) {
        emit(player.x + ex, player.y, 0.9, rnd(-0.4, 0.4), rnd(-0.4, 0.4), rnd(14, 20), rnd(0.12, 0.22), rnd(0.5, 0.9), PURPLES[(Math.random() * 3) | 0], 1);
      }
    }

    // Deflector bubble and nanite repairs
    if (state === 'playing' && player.alive) {
      if (perks.nanites) player.hull = Math.min(player.maxHull, player.hull + 0.8 * perks.nanites * dt);
      if (perks.shield && !shield.ready) {
        shield.cd -= dt;
        if (shield.cd <= 0) {
          shield.ready = true;
          shockwave(player.x, player.y, 0, 2.2, HDR(0xd9b8ff, 2.4), 0.35);
        }
      }
    }
    const bubble = perks.shield > 0 && shield.ready && player.alive && (state === 'playing' || state === 'draft' || state === 'paused');
    shieldMesh.visible = bubble;
    if (bubble) {
      shieldMesh.position.set(player.x, player.y, 0.1);
      shieldMesh.rotation.set(time * 0.4, time * 0.9, 0);
      shieldMat.opacity = 0.22 + Math.sin(time * 5) * 0.08;
    }

    // Auto-fire
    player.fireCd -= dt;
    const live = state === 'playing';
    const firing = player.alive && (live || state === 'attract' || state === 'won');
    if (firing && player.fireCd <= 0) {
      const rapid = run.power === 'rapid' && live;
      const rate = (live ? craft.fireRate * (1 + 0.18 * perks.overclock) : 8.5) * (rapid ? 1.9 : 1);
      player.fireCd = 1 / rate;
      const spread = run.power === 'spread' && live;
      // [x offset, sideways speed] per barrel
      const volley: [number, number][] = spread
        ? [
            [0, -9],
            [0, 0],
            [0, 9],
          ]
        : [
            [-0.22, 0],
            [0.22, 0],
          ];
      if (live && perks.fan >= 1) volley.push([-0.75, -6], [0.75, 6]);
      if (live && perks.fan >= 2) volley.push([-0.9, -13], [0.9, 13]);
      const dmg = live ? craft.damage + perks.heavy : 1;
      for (const [side, lane] of volley) {
        const s = shots.find((b) => !b.alive);
        if (!s) break;
        Object.assign(s, {
          alive: true,
          x: player.x + side,
          y: player.y,
          z: -0.8,
          px: player.x + side,
          py: player.y,
          pz: -0.8,
          vx: lane,
          vy: 0,
          vz: -115,
          life: 1.3,
          dmg,
          pierce: live ? perks.pierce : 0,
          ignore: null,
        });
        if (live) run.shots += 1;
      }
      if (live) audio.shoot();
    }

    // Seeker missiles
    if (live && perks.seeker && player.alive) {
      seekerT -= dt;
      if (seekerT <= 0) seekerT = launchMissile() ? [0, 1.5, 1.0, 0.65][perks.seeker] : 0.25;
    }
  }

  function updateShots(dt: number) {
    for (const s of shots) {
      if (!s.alive) continue;
      s.px = s.x;
      s.py = s.y;
      s.pz = s.z;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      s.life -= dt;
      if (s.life <= 0 || s.z < SPAWN_Z - 10) {
        s.alive = false;
        continue;
      }
      let spent = false;
      let struck = false;
      for (const k of KINDS) {
        for (const e of pools[k]) {
          if (!e.alive || e === s.ignore || e.z < SPAWN_Z + 6) continue;
          if (segHitsSphere(s.px, s.py, s.pz, s.x, s.y, s.z, e.x, e.y, e.z, e.r)) {
            e.hp -= s.dmg;
            e.flash = 1;
            struck = true;
            emit(s.x, s.y, e.z + e.r, rnd(-3, 3), rnd(-3, 3), rnd(4, 10), 0.22, 0.7, WHITE, 3);
            if (e.hp <= 0) kill(e);
            else audio.hit();
            // Piercing rounds carry on through the target.
            if (s.pierce > 0) {
              s.pierce -= 1;
              s.ignore = e;
            } else spent = true;
            break;
          }
        }
        if (struck) break;
      }
      if (!struck && bossState.active && bossState.dying === 0 && bossState.z > SPAWN_Z) {
        if (segHitsSphere(s.px, s.py, s.pz, s.x, s.y, s.z, bossState.x, bossState.y, bossState.z, 2.4)) {
          struck = true;
          spent = true;
          damageBoss(s.dmg);
          emit(s.x, s.y, bossState.z + 2.2, rnd(-4, 4), rnd(-4, 4), rnd(4, 10), 0.25, 0.8, WHITE, 3);
          audio.hit();
        }
      }
      if (struck && state === 'playing') run.hits += 1;
      if (spent) s.alive = false;
    }
  }

  function updateEnemies(dt: number) {
    const sp = speed();
    for (const e of pools.drone) {
      if (!e.alive) continue;
      e.t += dt;
      e.z += (sp * 0.55 + e.vz) * dt;
      e.x = clamp(e.bx + Math.sin(e.t * e.freq + e.phase) * e.ampX, -BX - 1, BX + 1);
      e.y = clamp(e.by + Math.cos(e.t * e.freq * 1.3 + e.phase) * e.ampY, Y_MIN, Y_MAX);
      e.ry += dt * e.spin;
      e.fireCd -= dt;
      if (e.shooter && e.fireCd <= 0 && e.z > -78 && e.z < -16 && (state === 'playing' || state === 'attract')) {
        e.fireCd = Math.max(0.9, 2.4 - run.wave * 0.12) + Math.random() * 1.2;
        if (state === 'playing') aimAt(e.x, e.y, e.z, 24 + run.wave * 1.4, 0.4);
      }
    }
    for (const e of pools.crystal) {
      if (!e.alive) continue;
      e.z += (sp * 0.75 + e.vz) * dt;
      e.rx += dt * e.spin * 0.7;
      e.ry += dt * e.spin;
    }
    for (const e of pools.hunter) {
      if (!e.alive) continue;
      e.t += dt;
      if (e.hold > 0 && e.z < -28) e.z = Math.min(-28, e.z + e.vz * dt);
      else if (e.hold > 0) {
        e.hold -= dt;
        e.x = clamp(e.bx + Math.sin(e.t * 1.3 + e.phase) * 4.2, -BX, BX);
        e.fireCd -= dt;
        if (e.fireCd <= 0 && state === 'playing') {
          e.fireCd = Math.max(0.8, 1.6 - run.wave * 0.06);
          for (const off of [-1.4, 0, 1.4]) {
            const dx = player.x + off - e.x;
            const dy = player.y - e.y;
            const dz = -e.z;
            const len = Math.hypot(dx, dy, dz);
            const s = 22 + run.wave;
            fireEnemy(e.x, e.y, e.z, (dx / len) * s, (dy / len) * s, (dz / len) * s);
          }
        }
      } else e.z += (sp + 10) * dt;
      e.rz += dt * e.spin;
    }

    // Collisions with the ship + despawn
    for (const k of KINDS) {
      for (const e of pools[k]) {
        if (!e.alive) continue;
        if (e.z > KILL_Z) {
          e.alive = false;
          continue;
        }
        if (Math.abs(e.z) < e.r + PLAYER_R && player.alive) {
          const d = Math.hypot(e.x - player.x, e.y - player.y);
          if (d < e.r + PLAYER_R) {
            if (state === 'playing') {
              damagePlayer(k === 'crystal' ? 22 : k === 'hunter' ? 26 : 18);
              kill(e);
            } else if (state === 'attract' || state === 'won') kill(e);
          }
        }
        if (e.flash > 0) e.flash = Math.max(0, e.flash - dt * 7);
      }
    }
  }

  function updateBoss(dt: number) {
    if (!bossState.active) return;
    bossState.t += dt;
    if (bossState.flash > 0) bossState.flash = Math.max(0, bossState.flash - dt * 6);
    if (bossState.dying > 0) {
      bossState.dying -= dt;
      if (Math.random() < 0.5) explode(bossState.x + rnd(-3, 3), bossState.y + rnd(-2.5, 2.5), bossState.z + rnd(-1, 1), 1.6);
      if (bossState.dying <= 0) {
        explode(bossState.x, bossState.y, bossState.z, 6, WHITE);
        audio.explode(true);
        flashFx = 0.9;
        bossState.active = false;
        boss.visible = false;
        dropPickup(bossState.x - 1.5, bossState.y, bossState.z, 1, 'repair');
        dropPickup(bossState.x + 1.5, bossState.y, bossState.z, 1, Math.random() < 0.5 ? 'spread' : 'rapid');
        // A moment to grab the drops, then the draft (or the victory screen after the last sector).
        if (state === 'playing') run.endT = 2.8;
        else nextWave();
      }
    } else {
      bossState.z += (-44 - bossState.z) * Math.min(1, dt * 0.9);
      bossState.x = Math.sin(bossState.t * 0.45) * 3.4;
      bossState.y = 3 + Math.sin(bossState.t * 0.7) * 0.9;
      const enraged = bossState.hp < bossState.max * 0.5;
      bossState.patternT += dt;
      bossState.fireT -= dt;
      if (bossState.z > -60 && state === 'playing') {
        const p = bossState.pattern;
        // Lateral speeds are sized by the radius a pattern should have when it reaches the ship's
        // plane (z = 0), so rings and spirals sweep through the play area instead of past it.
        const zStart = bossState.z + 2;
        if (p === 0 && bossState.fireT <= 0) {
          // Ring burst: alternates tight and wide rings, so the safe spot flips between outside and inside
          bossState.fireT = enraged ? 0.95 : 1.4;
          const n = enraged ? 18 : 14;
          bossState.angle += 0.3;
          bossState.rings++;
          const rx = bossState.rings % 2 ? 2.3 : 4.9;
          const t = -zStart / 17;
          for (let i = 0; i < n; i++) {
            const a = bossState.angle + (i / n) * Math.PI * 2;
            fireEnemy(bossState.x, bossState.y, zStart, (Math.cos(a) * rx) / t, (Math.sin(a) * rx * 0.6) / t, 17);
          }
        } else if (p === 1 && bossState.fireT <= 0) {
          // Aimed volleys from the turrets
          bossState.fireT = enraged ? 0.16 : 0.24;
          const t = turrets[Math.floor(Math.random() * turrets.length)];
          t.getWorldPosition(v4);
          aimAt(v4.x, v4.y, v4.z, 26, 0.6);
        } else if (p === 2 && bossState.fireT <= 0) {
          // Spiral stream
          bossState.fireT = enraged ? 0.07 : 0.1;
          bossState.angle += 0.42;
          const t = -zStart / 19;
          for (const off of [0, Math.PI]) {
            const a = bossState.angle + off;
            fireEnemy(bossState.x, bossState.y, zStart, (Math.cos(a) * 3.8) / t, (Math.sin(a) * 2.4) / t, 19);
          }
        }
        if (bossState.patternT > (p === 0 ? 5 : p === 1 ? 3 : 3.6)) {
          bossState.pattern = (p + 1) % 3;
          bossState.patternT = 0;
          bossState.fireT = 0.7;
        }
      }
    }
    boss.position.set(bossState.x, bossState.y, bossState.z);
    bossRing.rotation.z += dt * 0.8;
    bossRing2.rotation.z -= dt * 1.3;
    bossRing2.rotation.x = Math.sin(bossState.t) * 0.5;
    bossCore.rotation.x += dt * 0.6;
    bossCore.rotation.y += dt * 0.9;
    const f = bossState.flash;
    (bossCoreMat.uniforms.uRim.value as THREE.Color).setHex(0xff8cff).multiplyScalar(3.5 + f * 6);
    turrets.forEach((t, i) => {
      const a = bossState.t * 0.9 + (i / turrets.length) * Math.PI * 2;
      t.position.set(Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0.4);
      t.rotation.set(a, a * 1.3, 0);
    });
    // Contact with the boss body
    if (player.alive && Math.abs(bossState.z) < 3 && Math.hypot(bossState.x - player.x, bossState.y - player.y) < 3) damagePlayer(30);
  }

  function updateEnemyShots(dt: number) {
    for (const s of eshots) {
      if (!s.alive) continue;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      s.life -= dt;
      if (s.life <= 0 || s.z > KILL_Z || Math.abs(s.x) > 30 || s.y < -4 || s.y > 16) {
        s.alive = false;
        continue;
      }
      if (player.alive && Math.abs(s.z) < 0.7) {
        if (Math.hypot(s.x - player.x, s.y - player.y) < 0.62) {
          s.alive = false;
          damagePlayer(9 + Math.floor(run.wave / 2));
        }
      }
    }
  }

  function collect(p: Pickup, quiet = false) {
    p.alive = false;
    if (!quiet) {
      audio.pickup();
      shockwave(player.x, player.y, 0, 2.4, pickupColors[p.kind], 0.35);
    }
    if (p.kind === 'repair') {
      const add = Math.round(player.maxHull * 0.3);
      player.hull = Math.min(player.maxHull, player.hull + add);
      if (!quiet) cb.onBanner('Hull repaired', `+${add}`, 'pickup');
    } else if (p.kind === 'nova') {
      run.nova = Math.min(100, run.nova + 50);
      if (!quiet) cb.onBanner('Nova charge', '+50%', 'pickup');
    } else {
      run.power = p.kind;
      run.powerT = powerSeconds();
      if (!quiet) cb.onBanner(p.kind === 'rapid' ? 'Rapid fire' : 'Spread shot', `${Math.round(run.powerT)} seconds`, 'pickup');
    }
  }

  function updatePickups(dt: number) {
    const sp = speed();
    const reach = perks.magnet ? -60 : -14;
    for (const p of pickups) {
      if (!p.alive) continue;
      p.t += dt;
      p.z += sp * 0.45 * dt;
      // Magnet once close (from much further away with the Tractor beam)
      if (p.z > reach && state === 'playing') {
        const pull = perks.magnet ? 3.2 : 2.2;
        p.x += (player.x - p.x) * Math.min(1, dt * pull);
        p.y += (player.y - p.y) * Math.min(1, dt * pull);
        if (perks.magnet) p.z += sp * 0.6 * dt;
      }
      if (p.z > KILL_Z) p.alive = false;
      if (state === 'playing' && player.alive && Math.abs(p.z) < 1.4 && Math.hypot(p.x - player.x, p.y - player.y) < 1.4) collect(p);
    }
  }

  function nextWave() {
    run.wave += 1;
    run.waveT = 0;
    run.spawnT = 2;
    run.endT = 0;
    run.fenceT = rnd(5, 8);
    palIndex = sectorOf(run.wave) % PALETTES.length;
    if (state !== 'playing') return;
    const sector = sectorOf(run.wave);
    if (run.wave % WAVES_PER_SECTOR === 0) {
      run.bossDue = true;
      run.bossDelay = 2.8;
      cb.onBanner(`Wave ${run.wave}`, 'Boss incoming', 'warn');
    } else if ((run.wave - 1) % WAVES_PER_SECTOR === 0) {
      const name = SECTORS[sector % SECTORS.length].name;
      cb.onBanner(`Sector ${sector + 1}`, sector >= SECTORS.length ? `${name} · Endless` : name, 'wave');
    } else {
      cb.onBanner(`Wave ${run.wave}`, run.wave === 2 ? 'Hunters inbound' : run.wave === 3 ? 'Laser fences ahead' : 'Speed up', 'wave');
    }
  }

  function spawnFence() {
    const f = fences.find((x) => !x.alive);
    if (!f) return;
    f.alive = true;
    f.z = FENCE_SPAWN_Z;
    f.lit = false;
    f.passed = false;
    f.vertical = Math.random() < 0.55;
    f.gapW = f.vertical ? 4.2 : 2.1;
    f.gap = f.vertical ? rnd(-BX + 2.2, BX - 2.2) : rnd(Y_MIN + 1.05, Y_MAX - 1.05);
    audio.charge();
    if (!run.fenceSeen) {
      run.fenceSeen = true;
      cb.onBanner('Laser fence', 'Fly through the gap', 'warn');
    }
  }

  function updateFences(dt: number) {
    const sp = speed();
    for (const f of fences) {
      if (!f.alive) continue;
      const prevZ = f.z;
      f.z += sp * dt;
      if (!f.lit && f.z > FENCE_LIGHT_Z) {
        f.lit = true;
        audio.laser();
      }
      if (!f.passed && prevZ < 0 && f.z >= 0) {
        f.passed = true;
        if (state === 'playing' && player.alive) {
          const off = f.vertical ? Math.abs(player.x - f.gap) : Math.abs(player.y - f.gap);
          if (off > f.gapW / 2 - (f.vertical ? 0.35 : 0.24)) damagePlayer(20);
          else {
            const bonus = Math.round(250 * mult() * scoreMult());
            run.score += bonus;
            cb.onBanner('Threaded', `+${bonus}`, 'pickup');
          }
        }
      }
      // Gone once it is past the ship; between the ship and the camera it would only fill the lens.
      if (f.z > 2.5) f.alive = false;
    }
  }

  function updateDirector(dt: number) {
    if (state === 'playing') {
      run.waveT += dt;
      if (run.bossDue) {
        run.bossDelay -= dt;
        if (run.bossDelay <= 0) {
          run.bossDue = false;
          spawnBoss();
        }
      }
      if (run.endT > 0) {
        run.endT -= dt;
        if (run.endT <= 0) {
          endWave();
          return;
        }
      } else if (!bossState.active && !run.bossDue && run.waveT > WAVE_SECONDS) run.endT = 2.2;
      if (run.comboT > 0) run.comboT -= dt;
      else if (run.combo > 0) run.combo = 0;
      if (run.powerT > 0) {
        run.powerT -= dt;
        if (run.powerT <= 0) run.power = null;
      }
      // Laser fences from wave 3; during Warden fights only from the second sector on
      if (run.wave >= 3 && run.endT <= 0 && !run.bossDue && (!bossState.active || sectorOf(run.wave) >= 1)) {
        run.fenceT -= dt;
        if (run.fenceT <= 0) {
          spawnFence();
          const gap = Math.max(5.5, 11 - (run.wave - 3) * 0.45);
          run.fenceT = (bossState.active ? gap * 1.6 : gap) * rnd(0.85, 1.2);
        }
      }
      // The quiet gap at the end of a wave: nothing new spawns.
      if (run.endT > 0) return;
    }
    run.spawnT -= dt;
    if (run.spawnT <= 0) {
      const w = state === 'playing' ? run.wave : 1;
      const base = bossState.active || run.bossDue ? 3.2 : Math.max(0.32, 1.15 - (w - 1) * 0.1);
      run.spawnT = base * rnd(0.65, 1.3);
      const r = Math.random();
      if (bossState.active) {
        if (r < 0.5) spawnDrone(rnd(-BX, BX), rnd(Y_MIN + 0.5, Y_MAX), 0, 0);
      } else if (w >= 2 && r < 0.1 + Math.min(0.12, w * 0.015)) spawnHunter();
      else if (r < 0.42) {
        spawnCrystal();
        if (w >= 3 && Math.random() < 0.4) spawnCrystal();
      } else spawnFormation();
    }
  }

  function updateWorld(dt: number) {
    const sp = speed();
    worldOffset += sp * dt;
    floorMat.uniforms.uOffset.value = worldOffset;
    floorMat.uniforms.uPulse.value = Math.max(0, Math.sin(time * 3.6)) * 0.2 + flashFx * 0.6;
    sunMat.uniforms.uTime.value = time;
    ring1.rotation.z += dt * 0.08;
    ring2.rotation.z -= dt * 0.15;

    for (let i = 0; i < PYLONS; i++) {
      const p = pylonData[i];
      p.z += sp * dt;
      if (p.z > 20) {
        p.z -= 207;
        p.h = rnd(3, 18);
        p.x = (i % 2 ? 1 : -1) * rnd(13, 22);
      }
      s4.set(1, p.h, 1);
      v4.set(p.x, -1.6 + p.h / 2, p.z);
      q4.identity();
      m4.compose(v4, q4, s4);
      pylons.setMatrixAt(i, m4);
    }
    pylons.instanceMatrix.needsUpdate = true;

    const len = 2 + sp * 0.12;
    for (let i = 0; i < STREAKS; i++) {
      const s = streakData[i];
      s.z += sp * 1.6 * dt;
      if (s.z > 12) s.z -= 175;
      const o = i * 6;
      streakPos[o] = streakPos[o + 3] = s.x;
      streakPos[o + 1] = streakPos[o + 4] = s.y;
      streakPos[o + 2] = s.z;
      streakPos[o + 5] = s.z - len;
    }
    (streakGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  function updateParticles(dt: number) {
    for (let i = 0; i < PCAP; i++) {
      if (pLife[i] <= 0) continue;
      pLife[i] -= dt;
      if (pLife[i] <= 0) {
        pAlpha[i] = 0;
        pSize[i] = 0;
        continue;
      }
      const drag = Math.max(0, 1 - pDrag[i] * dt);
      pVel[i * 3] *= drag;
      pVel[i * 3 + 1] *= drag;
      pVel[i * 3 + 2] *= drag;
      pPos[i * 3] += pVel[i * 3] * dt;
      pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt;
      pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt;
      const k = pLife[i] / pMax[i];
      pAlpha[i] = k;
      pSize[i] = pBase[i] * (0.4 + 0.6 * k);
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.aColor.needsUpdate = true;
    pGeo.attributes.aSize.needsUpdate = true;
    pGeo.attributes.aAlpha.needsUpdate = true;

    for (const r of rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const k = 1 - r.life / r.max;
      r.mesh.scale.setScalar(0.3 + k * r.size);
      r.mat.opacity = (1 - k) * 0.9;
      r.mesh.quaternion.copy(camera.quaternion);
      if (r.life <= 0) r.mesh.visible = false;
    }

    if (novaT >= 0) {
      novaT += dt;
      const k = novaT / 0.7;
      novaMesh.position.set(player.x, player.y, -2);
      novaMesh.scale.setScalar(1 + k * 70);
      novaMat.opacity = Math.max(0, 0.6 * (1 - k));
      if (k >= 1) {
        novaT = -1;
        novaMesh.visible = false;
      }
    }
  }

  function writeInstances() {
    const writeKind = (list: Enemy[], mesh: THREE.InstancedMesh, core?: THREE.InstancedMesh) => {
      let n = 0;
      for (const e of list) {
        if (!e.alive) continue;
        e4.set(e.rx, e.ry, e.rz);
        q4.setFromEuler(e4);
        s4.setScalar(e.scale);
        v4.set(e.x, e.y, e.z);
        m4.compose(v4, q4, s4);
        mesh.setMatrixAt(n, m4);
        col4.setRGB(e.flash, 0, 0);
        mesh.setColorAt(n, col4);
        if (core) {
          core.setMatrixAt(n, m4);
          if (flashMeshes.has(core)) core.setColorAt(n, col4);
        }
        n++;
      }
      mesh.count = n;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      if (core) {
        core.count = n;
        core.instanceMatrix.needsUpdate = true;
        if (core.instanceColor) core.instanceColor.needsUpdate = true;
      }
    };
    writeKind(pools.drone, droneMesh, droneCore);
    writeKind(pools.crystal, crystalMesh);
    writeKind(pools.hunter, hunterMesh, hunterCore);

    let n = 0;
    for (const s of shots) {
      if (!s.alive) continue;
      v4.set(s.x, s.y, s.z);
      q4.identity();
      s4.set(1, 1, 1);
      m4.compose(v4, q4, s4);
      shotMesh.setMatrixAt(n++, m4);
    }
    shotMesh.count = n;
    shotMesh.instanceMatrix.needsUpdate = true;

    n = 0;
    const pulse = 1 + Math.sin(time * 18) * 0.15;
    for (const s of eshots) {
      if (!s.alive) continue;
      v4.set(s.x, s.y, s.z);
      q4.identity();
      s4.setScalar(pulse);
      m4.compose(v4, q4, s4);
      eshotMesh.setMatrixAt(n, m4);
      eshotHalo.setMatrixAt(n, m4);
      n++;
    }
    eshotMesh.count = n;
    eshotHalo.count = n;
    eshotMesh.instanceMatrix.needsUpdate = true;
    eshotHalo.instanceMatrix.needsUpdate = true;

    n = 0;
    for (const m of missiles) {
      if (!m.alive) continue;
      v4.set(m.vx, m.vy, m.vz).normalize();
      q4.setFromUnitVectors(FORWARD, v4);
      v4.set(m.x, m.y, m.z);
      s4.set(1, 1, 1);
      m4.compose(v4, q4, s4);
      missileMesh.setMatrixAt(n++, m4);
    }
    missileMesh.count = n;
    missileMesh.instanceMatrix.needsUpdate = true;

    // Laser fences: bars, a frame, and white-hot posts either side of the gap
    n = 0;
    const bar = (x: number, y: number, z: number, sx: number, sy: number, color: THREE.Color) => {
      if (n >= FENCES * FENCE_BARS) return;
      v4.set(x, y, z);
      q4.identity();
      s4.set(sx, sy, 0.2);
      m4.compose(v4, q4, s4);
      fenceMesh.setMatrixAt(n, m4);
      fenceMesh.setColorAt(n, color);
      n++;
    };
    const midY = (Y_MIN + Y_MAX) / 2;
    const tall = Y_MAX - Y_MIN + 2.2;
    const wide = BX * 2 + 2.6;
    for (const f of fences) {
      if (!f.alive) continue;
      // Fade as it reaches the ship, so a fence filling the screen never floods the bloom.
      const near = clamp((4 - f.z) / 26, 0.15, 1);
      const flick = (f.lit ? 0.9 + Math.sin(time * 40) * 0.1 : 0.5 + 0.5 * Math.abs(Math.sin(time * 14 + f.z * 0.05))) * near;
      const w = f.lit ? 0.16 : 0.07;
      const beam = col4.copy(f.lit ? FENCE_LIT : FENCE_DIM).multiplyScalar(flick);
      const rail = colRail.copy(FENCE_RAIL).multiplyScalar(f.lit ? flick : 0.35 * flick);
      const post = colPost.copy(WHITE).multiplyScalar(f.lit ? 0.62 * flick : 0.18 * flick);
      const half = f.gapW / 2;
      if (f.vertical) {
        for (let x = -BX - 0.6; x <= BX + 0.61; x += 1.15) if (Math.abs(x - f.gap) > half + 0.3) bar(x, midY, f.z, w, tall, beam);
        bar(f.gap - half, midY, f.z, w * 1.8, tall, post);
        bar(f.gap + half, midY, f.z, w * 1.8, tall, post);
        bar(0, Y_MIN - 1.1, f.z, wide, w * 1.6, rail);
        bar(0, Y_MAX + 1.1, f.z, wide, w * 1.6, rail);
      } else {
        for (let y = Y_MIN - 0.45; y <= Y_MAX + 0.46; y += 0.62) if (Math.abs(y - f.gap) > half + 0.22) bar(0, y, f.z, wide, w, beam);
        bar(0, f.gap - half, f.z, wide, w * 1.8, post);
        bar(0, f.gap + half, f.z, wide, w * 1.8, post);
        bar(-wide / 2, midY, f.z, w * 1.6, tall, rail);
        bar(wide / 2, midY, f.z, w * 1.6, tall, rail);
      }
    }
    fenceMesh.count = n;
    fenceMesh.instanceMatrix.needsUpdate = true;
    if (fenceMesh.instanceColor) fenceMesh.instanceColor.needsUpdate = true;

    const counts: Record<PickupKind, number> = { repair: 0, rapid: 0, spread: 0, nova: 0 };
    for (const p of pickups) {
      if (!p.alive) continue;
      const mesh = pickupMeshes[p.kind];
      if (counts[p.kind] >= PICKUPS) continue;
      e4.set(p.t * 1.5, p.t * 2.2, 0);
      q4.setFromEuler(e4);
      s4.setScalar(1 + Math.sin(p.t * 6) * 0.12);
      v4.set(p.x, p.y, p.z);
      m4.compose(v4, q4, s4);
      mesh.setMatrixAt(counts[p.kind]++, m4);
    }
    (Object.keys(pickupMeshes) as PickupKind[]).forEach((k) => {
      pickupMeshes[k].count = counts[k];
      pickupMeshes[k].instanceMatrix.needsUpdate = true;
    });
  }

  function updateCamera(dt: number) {
    shake = Math.max(0, shake - dt * 2.4);
    const sx = (Math.random() - 0.5) * shake * 0.6;
    const sy = (Math.random() - 0.5) * shake * 0.6;
    const aspect = camera.aspect;
    const back = aspect < 1 ? 11 : 7.2;
    camera.fov = aspect < 1 ? 72 : 64;
    camera.position.set(player.x * 0.62 + sx, 2.3 + player.y * 0.45 + sy, back);
    camera.lookAt(player.x * 0.4, 1.3 + player.y * 0.36, -30);
    camera.rotation.z += player.bank * 0.12;
    camera.updateProjectionMatrix();
    hurtFx = Math.max(0, hurtFx - dt * 2.2);
    flashFx = Math.max(0, flashFx - dt * 2.5);
    fx.uniforms.uHurt.value = hurtFx;
    fx.uniforms.uFlash.value = flashFx * 0.5;
    fx.uniforms.uAb.value = Math.min(1, shake * 0.8 + (speed() - 36) / 60);
  }

  function emitHud(dt: number) {
    if (state !== 'playing') return;
    hudT -= dt;
    if (hudT > 0) return;
    hudT = 1 / 12;
    cb.onHud({
      score: run.score,
      mult: mult(),
      combo: run.combo,
      hull: player.hull,
      hullMax: player.maxHull,
      nova: run.nova,
      wave: run.wave,
      sector: sectorOf(run.wave),
      boss: bossState.active && bossState.dying === 0 ? Math.max(0, bossState.hp / bossState.max) : null,
      power: run.power,
      powerLeft: Math.max(0, run.powerT),
      shield: perks.shield ? (shield.ready ? 1 : clamp(1 - shield.cd / shield.max, 0, 1)) : null,
    });
  }

  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const realDt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state !== 'paused') {
      const dt = realDt * timeScale;
      time += dt;
      // While an upgrade is being chosen only the scenery moves.
      if (state !== 'draft') updateDirector(dt);
      updatePlayer(dt);
      updateShots(dt);
      updateMissiles(dt);
      updateEnemies(dt);
      updateBoss(dt);
      updateEnemyShots(dt);
      updateFences(dt);
      updatePickups(dt);
      updateWorld(dt);
      updatePalette(realDt);
      updateParticles(dt);
      writeInstances();
      updateCamera(realDt);
      emitHud(realDt);
      audio.setIntensity(bossState.active ? 1 : Math.min(1, (run.wave - 1) / 6));

      if (state === 'playing' && !player.alive) {
        run.deathT -= realDt;
        timeScale = Math.min(1, timeScale + realDt * 0.4);
        if (run.deathT <= 0) {
          timeScale = 1;
          audio.stopMusic();
          setState('over');
          cb.onGameOver(stats());
          // Keep the world alive behind the results screen.
          player.alive = true;
          player.invuln = 0;
          ship.visible = false;
        }
      }
    }
    composer.render();
  }

  // ---------------------------------------------------------------- input
  const isTyping = (t: EventTarget | null) =>
    t instanceof HTMLElement && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);

  const onKeyDown = (e: KeyboardEvent) => {
    if (isTyping(e.target)) return;
    const k = e.key.toLowerCase();
    if (state === 'playing') {
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'w', 'a', 's', 'd', ' '].includes(k)) {
        e.preventDefault();
        keys.add(k);
      }
      if (k === ' ' || k === 'e') triggerNova();
      if (k === 'p' || k === 'escape') api.pause();
    } else if (state === 'paused' && (k === 'p' || k === 'escape')) {
      e.preventDefault();
      api.resume();
    }
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());

  const toTarget = (clientX: number, clientY: number) => {
    const r = canvas.getBoundingClientRect();
    const nx = ((clientX - r.left) / r.width) * 2 - 1;
    const ny = -(((clientY - r.top) / r.height) * 2 - 1);
    player.tx = clamp(nx * BX * 1.25, -BX, BX);
    player.ty = clamp(3.0 + ny * 3.3, Y_MIN, Y_MAX);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (state !== 'playing') return;
    if (e.pointerType === 'mouse') {
      pointerMode = 'mouse';
      toTarget(e.clientX, e.clientY);
    } else if (touchLast) {
      pointerMode = 'touch';
      const r = canvas.getBoundingClientRect();
      player.tx = clamp(player.tx + ((e.clientX - touchLast.x) / r.width) * BX * 3.2, -BX, BX);
      player.ty = clamp(player.ty - ((e.clientY - touchLast.y) / r.height) * (Y_MAX - Y_MIN) * 2.4, Y_MIN, Y_MAX);
      touchLast = { x: e.clientX, y: e.clientY };
    }
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') {
      touchLast = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    }
  };
  const onPointerUp = () => {
    touchLast = null;
  };
  const onContext = (e: MouseEvent) => {
    if (state === 'playing') {
      e.preventDefault();
      triggerNova();
    }
  };
  const onBlur = () => {
    keys.clear();
    if (state === 'playing') api.pause();
  };
  const onVisibility = () => {
    if (document.hidden && state === 'playing') api.pause();
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('contextmenu', onContext);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    pMat.uniforms.uPixel.value = renderer.getPixelRatio();
  }
  resize();

  function loop(on: boolean) {
    if (on && !running) {
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (!on && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  }

  const api: RiftRunner = {
    start(shipId?: ShipId) {
      audio.resume();
      applyShip(SHIPS.find((s) => s.id === shipId) ?? craft);
      resetRun();
      setState('playing');
      audio.startMusic();
      cb.onBanner('Sector 1', `${SECTORS[0].name} · Wave 1`, 'wave');
      hudT = 0;
      loop(visible);
    },
    previewShip(shipId: ShipId) {
      if (state === 'playing' || state === 'paused' || state === 'draft') return;
      const s = SHIPS.find((x) => x.id === shipId);
      if (s && s !== craft) {
        applyShip(s);
        shockwave(player.x, player.y, 0, 2.6, HDR(s.color, 3), 0.4);
      }
    },
    choosePerk(id: PerkId) {
      if (state !== 'draft' || !run.draft.includes(id)) return;
      applyPerk(id);
      audio.perk();
      shockwave(player.x, player.y, 0, 3.2, HDR(craft.color, 3.2), 0.45);
      run.draft = [];
      last = performance.now();
      setState('playing');
      nextWave();
      hudT = 0;
    },
    continueEndless() {
      if (state !== 'won') return;
      run.endless = true;
      player.alive = true;
      player.invuln = 1.2;
      clearWorld();
      audio.startMusic();
      run.draft = draftOptions();
      if (run.draft.length) {
        setState('draft');
        cb.onDraft({ wave: run.wave, options: run.draft.map((id) => ({ id, level: perks[id] })) });
      } else {
        setState('playing');
        nextWave();
      }
    },
    pause() {
      if (state !== 'playing') return;
      keys.clear();
      setState('paused');
      audio.stopMusic();
    },
    resume() {
      if (state !== 'paused') return;
      last = performance.now();
      setState('playing');
      audio.startMusic();
    },
    quit() {
      audio.stopMusic();
      clearWorld();
      Object.assign(player, { alive: true, invuln: 0, hull: craft.hull, maxHull: craft.hull });
      for (const p of PERKS) perks[p.id] = 0;
      shield.ready = false;
      run.power = null;
      run.wave = 1;
      run.endT = 0;
      run.draft = [];
      palIndex = 0;
      timeScale = 1;
      ship.visible = true;
      setState('attract');
    },
    setVisible(v: boolean) {
      visible = v;
      if (!v && state === 'playing') api.pause();
      loop(v);
    },
    setMuted(m: boolean) {
      audio.setMuted(m);
    },
    nova() {
      triggerNova();
    },
    resize,
    getState: () => state,
    dispose() {
      loop(false);
      audio.dispose();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('contextmenu', onContext);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose?.();
      });
      disposables.forEach((d) => d.dispose());
      composer.dispose();
      renderer.dispose();
    },
  };

  setState('attract');
  return api;
}
