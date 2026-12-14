/**
 * LCARS-style console chirps, synthesized with the Web Audio API (no audio files, nothing taken
 * from the show). The voice is tuned to evoke TNG panels: short, bright, glassy blips high in the
 * register, each starting a touch sharp and dropping onto its note.
 * Off by default; the choice is kept in localStorage.
 */

export type Tone = "select" | "nav" | "external" | "on" | "off";

const KEY = "lcars-sound";
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;

interface Blip {
  /** Note frequency, Hz. */
  f: number;
  /** Start, seconds after the click. */
  t: number;
  /** Length, seconds. */
  d: number;
  /** Peak volume, 0–1 (default 1). */
  v?: number;
}

// Notes: E6 1319, G6 1568, A6 1760, C7 2093, D7 2349, E7 2637, G7 3136.
const TONES: Record<Tone, Blip[]> = {
  // Panel tap: one crisp high blip with a quieter echo a fourth below.
  select: [
    { f: 2637, t: 0, d: 0.045 },
    { f: 1976, t: 0.05, d: 0.035, v: 0.55 },
  ],
  // Moving to another page: a quick rising three-note acknowledgement.
  nav: [
    { f: 1568, t: 0, d: 0.04, v: 0.8 },
    { f: 2093, t: 0.045, d: 0.04, v: 0.9 },
    { f: 2637, t: 0.09, d: 0.06 },
  ],
  // Leaving the site: the same figure, falling.
  external: [
    { f: 2637, t: 0, d: 0.04 },
    { f: 2093, t: 0.045, d: 0.04, v: 0.9 },
    { f: 1568, t: 0.09, d: 0.07, v: 0.8 },
  ],
  // Audio on: a fast ascending warble, like a console coming online.
  on: [
    { f: 1319, t: 0, d: 0.035, v: 0.7 },
    { f: 1760, t: 0.04, d: 0.035, v: 0.8 },
    { f: 2349, t: 0.08, d: 0.035, v: 0.9 },
    { f: 3136, t: 0.12, d: 0.08 },
  ],
  // Audio off: two low, soft descending notes.
  off: [
    { f: 1760, t: 0, d: 0.05, v: 0.7 },
    { f: 1175, t: 0.06, d: 0.09, v: 0.6 },
  ],
};

const MASTER = 0.09;

export function isSoundOn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false;
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private mode: the toggle still works for this page view.
  }
  listeners.forEach((l) => l());
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// A glassy timbre: the fundamental plus a little of the 2nd and 3rd harmonics.
const waves = new WeakMap<BaseAudioContext, PeriodicWave>();
function voice(ac: BaseAudioContext) {
  let wave = waves.get(ac);
  if (!wave) {
    wave = ac.createPeriodicWave(new Float32Array([0, 0, 0, 0]), new Float32Array([0, 1, 0.22, 0.12]));
    waves.set(ac, wave);
  }
  return wave;
}

/** Schedules a tone on any audio context (an OfflineAudioContext too, for testing). */
export function schedule(ac: BaseAudioContext, tone: Tone, at = ac.currentTime) {
  const out = ac.createGain();
  out.gain.value = MASTER;
  out.connect(ac.destination);
  for (const { f, t, d, v = 1 } of TONES[tone]) {
    const start = at + t;
    const end = start + d;
    const osc = ac.createOscillator();
    osc.setPeriodicWave(voice(ac));
    // Start ~3% sharp and drop onto the note: the "chirp".
    osc.frequency.setValueAtTime(f * 1.03, start);
    osc.frequency.exponentialRampToValueAtTime(f, start + 0.012);
    const env = ac.createGain();
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(v, start + 0.003);
    env.gain.setValueAtTime(v, end - 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, end);
    osc.connect(env).connect(out);
    osc.start(start);
    osc.stop(end + 0.01);
  }
}

/** Plays a tone. Call from a user gesture (a click) so the browser allows audio. */
export function play(tone: Tone) {
  if (typeof window === "undefined") return;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();
  schedule(ctx, tone);
}
