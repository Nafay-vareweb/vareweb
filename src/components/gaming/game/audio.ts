// Synthesized sound for RIFT RUNNER: every effect and the music loop are
// generated with the Web Audio API, so the game ships no audio files.

export type GameAudio = {
  /** Must be called from a user gesture before anything is audible. */
  resume(): Promise<void>;
  setMuted(muted: boolean): void;
  shoot(): void;
  hit(): void;
  explode(big?: boolean): void;
  hurt(): void;
  pickup(): void;
  nova(): void;
  alarm(): void;
  /** Rising whine while a rift laser charges. */
  charge(): void;
  /** The laser firing. */
  laser(): void;
  /** The deflector absorbing a hit. */
  shield(): void;
  /** Picking an upgrade. */
  perk(): void;
  /** Sealing the rift. */
  victory(): void;
  startMusic(): void;
  stopMusic(): void;
  setIntensity(level: number): void;
  dispose(): void;
};

const NOTE = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

// Am - F - C - G, one bar each, as MIDI roots
const ROOTS = [45, 41, 48, 43];
const CHORDS = [
  [57, 60, 64, 69],
  [53, 57, 60, 65],
  [55, 60, 64, 67],
  [55, 59, 62, 67],
];

export function createAudio(): GameAudio {
  let ctx: AudioContext | null = null;
  let master: GainNode;
  let sfx: GainNode;
  let music: GainNode;
  let noise: AudioBuffer;
  let delay: DelayNode;
  let muted = false;
  let musicTimer: ReturnType<typeof setInterval> | null = null;
  let nextNoteTime = 0;
  let step = 0;
  let intensity = 0;
  let lastShot = 0;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.9;
    master.connect(comp).connect(ctx.destination);
    sfx = ctx.createGain();
    sfx.gain.value = 0.42;
    sfx.connect(master);
    music = ctx.createGain();
    music.gain.value = 0.2;
    music.connect(master);
    delay = ctx.createDelay(1);
    delay.delayTime.value = (60 / 112) * 0.75;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const dl = ctx.createBiquadFilter();
    dl.type = 'lowpass';
    dl.frequency.value = 2200;
    delay.connect(fb).connect(dl).connect(delay);
    delay.connect(music);
    noise = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function env(g: GainNode, t: number, a: number, peak: number, d: number) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  function tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, out?: AudioNode, when?: number) {
    if (!ctx) return;
    const t = when ?? ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    env(g, t, 0.004, vol, dur);
    o.connect(g).connect(out ?? sfx);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function burst(dur: number, vol: number, filter: BiquadFilterType, f0: number, f1: number, out?: AudioNode, when?: number) {
    if (!ctx) return;
    const t = when ?? ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const flt = ctx.createBiquadFilter();
    flt.type = filter;
    flt.frequency.setValueAtTime(f0, t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = ctx.createGain();
    env(g, t, 0.003, vol, dur);
    src.connect(flt).connect(g).connect(out ?? sfx);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.05);
  }

  function scheduleStep(t: number) {
    if (!ctx) return;
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const root = ROOTS[bar];
    // Kick on the beat, snare on 2 and 4, hats on 8ths
    if (s % 4 === 0) tone('sine', 140, 38, 0.32, 0.9, music, t);
    if (s === 4 || s === 12) burst(0.16, 0.42, 'bandpass', 1800, 900, music, t);
    if (s % 2 === 0) burst(0.04, intensity > 0.5 ? 0.18 : 0.11, 'highpass', 8000, 6000, music, t);
    // Bass: driving 8ths with an octave pop
    if (s % 2 === 0) {
      const o = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = NOTE(root + (s % 8 === 6 ? 12 : 0) - 12);
      flt.type = 'lowpass';
      flt.Q.value = 6;
      flt.frequency.setValueAtTime(520 + intensity * 900, t);
      flt.frequency.exponentialRampToValueAtTime(140, t + 0.2);
      env(g, t, 0.005, 0.5, 0.22);
      o.connect(flt).connect(g).connect(music);
      o.start(t);
      o.stop(t + 0.3);
    }
    // Arp through the delay
    const chord = CHORDS[bar];
    const idx = [0, 1, 2, 3, 2, 1][s % 6];
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.value = NOTE(chord[idx] + 12);
    env(g, t, 0.004, 0.07 + intensity * 0.04, 0.12);
    o.connect(g);
    g.connect(music);
    g.connect(delay);
    o.start(t);
    o.stop(t + 0.18);
  }

  return {
    async resume() {
      const c = ensure();
      if (c.state === 'suspended') await c.resume().catch(() => {});
    },
    setMuted(m: boolean) {
      muted = m;
      if (ctx && master) master.gain.setTargetAtTime(m ? 0 : 0.9, ctx.currentTime, 0.05);
    },
    shoot() {
      if (!ctx) return;
      // Cap the rate so rapid fire doesn't turn into a buzz
      if (ctx.currentTime - lastShot < 0.07) return;
      lastShot = ctx.currentTime;
      tone('square', 1300 + Math.random() * 200, 260, 0.08, 0.06);
    },
    hit() {
      tone('triangle', 520, 180, 0.06, 0.12);
    },
    explode(big = false) {
      burst(big ? 1.1 : 0.45, big ? 0.9 : 0.5, 'lowpass', big ? 2400 : 1800, 60);
      tone('sine', big ? 120 : 160, 30, big ? 0.9 : 0.35, big ? 0.9 : 0.5);
    },
    hurt() {
      tone('sawtooth', 220, 55, 0.35, 0.45);
      burst(0.25, 0.35, 'bandpass', 900, 300);
    },
    pickup() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [0, 4, 7, 12].forEach((n, i) => tone('triangle', NOTE(76 + n), NOTE(76 + n), 0.12, 0.22, undefined, t + i * 0.055));
    },
    nova() {
      burst(1.6, 0.9, 'lowpass', 6000, 80);
      tone('sawtooth', 70, 900, 0.5, 0.35);
      tone('sine', 90, 25, 1.2, 0.9);
    },
    alarm() {
      if (!ctx) return;
      const t = ctx.currentTime;
      for (let i = 0; i < 3; i++) tone('square', 660, 440, 0.32, 0.18, undefined, t + i * 0.45);
    },
    charge() {
      tone('sawtooth', 180, 1400, 1.1, 0.12);
      tone('sine', 360, 2200, 1.1, 0.08);
    },
    laser() {
      burst(0.6, 0.7, 'bandpass', 3200, 400);
      tone('sawtooth', 900, 60, 0.55, 0.4);
    },
    shield() {
      tone('triangle', 1600, 300, 0.3, 0.3);
      burst(0.2, 0.3, 'highpass', 5000, 2000);
    },
    perk() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [0, 7, 12, 16, 19].forEach((n, i) => tone('square', NOTE(64 + n), NOTE(64 + n), 0.14, 0.12, undefined, t + i * 0.06));
    },
    victory() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [0, 4, 7, 12, 7, 12, 16, 19, 24].forEach((n, i) => tone(i % 2 ? 'triangle' : 'square', NOTE(60 + n), NOTE(60 + n), 0.22, 0.16, undefined, t + i * 0.11));
      tone('sine', 65, 65, 1.6, 0.5, undefined, t + 0.9);
    },
    startMusic() {
      const c = ensure();
      if (musicTimer) return;
      nextNoteTime = c.currentTime + 0.08;
      const sixteenth = 60 / 112 / 4;
      musicTimer = setInterval(() => {
        if (!ctx) return;
        while (nextNoteTime < ctx.currentTime + 0.12) {
          scheduleStep(nextNoteTime);
          nextNoteTime += sixteenth;
          step++;
        }
      }, 25);
    },
    stopMusic() {
      if (musicTimer) clearInterval(musicTimer);
      musicTimer = null;
    },
    setIntensity(level: number) {
      intensity = Math.max(0, Math.min(1, level));
    },
    dispose() {
      if (musicTimer) clearInterval(musicTimer);
      musicTimer = null;
      ctx?.close().catch(() => {});
      ctx = null;
    },
  };
}
