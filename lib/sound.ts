/**
 * LCARS-style console chirps, synthesized with the Web Audio API (no audio files).
 * Off by default; the choice is kept in localStorage.
 */

export type Tone = "select" | "nav" | "external" | "on" | "off";

const KEY = "lcars-sound";
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;

// Each tone is a list of [frequency Hz, start s, length s].
const TONES: Record<Tone, [number, number, number][]> = {
  select: [[1320, 0, 0.06], [990, 0.055, 0.07]],
  nav: [[880, 0, 0.05], [1175, 0.05, 0.05], [1480, 0.1, 0.07]],
  external: [[1480, 0, 0.05], [1175, 0.05, 0.05], [880, 0.1, 0.08]],
  on: [[660, 0, 0.06], [990, 0.07, 0.06], [1320, 0.14, 0.09]],
  off: [[990, 0, 0.06], [660, 0.07, 0.09]],
};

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

/** Plays a tone. Call from a user gesture (a click) so the browser allows audio. */
export function play(tone: Tone) {
  if (typeof window === "undefined") return;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();
  const now = ctx.currentTime;
  for (const [freq, start, length] of TONES[tone]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t = now + start;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.005);
    gain.gain.setValueAtTime(0.12, t + length - 0.015);
    gain.gain.linearRampToValueAtTime(0, t + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length + 0.01);
  }
}
