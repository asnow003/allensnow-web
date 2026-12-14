"use client";

import { useEffect, useSyncExternalStore } from "react";
import { isSoundOn, play, setSoundOn, subscribeSound, type Tone } from "@/lib/sound";

export function useSoundOn() {
  return useSyncExternalStore(subscribeSound, isSoundOn, () => false);
}

/**
 * Plays a chirp for every click on a link or button while sound is on. An element can pick its
 * tone with data-tone; otherwise links leaving the site sound "external" and the rest "select".
 */
export function ClickSounds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!isSoundOn()) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button");
      if (!el || el.dataset.tone === "none") return;
      let tone = el.dataset.tone as Tone | undefined;
      if (!tone) {
        const a = el instanceof HTMLAnchorElement ? el : null;
        tone = a && a.target === "_blank" ? "external" : a ? "nav" : "select";
      }
      play(tone);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

export function SoundToggle() {
  const on = useSoundOn();
  return (
    <button
      type="button"
      data-tone="none"
      aria-pressed={on}
      onClick={() => {
        setSoundOn(!on);
        play(on ? "off" : "on");
      }}
      className={`lcars-pill ${on ? "bg-lcars-butter" : "bg-lcars-red"}`}
    >
      Audio {on ? "On" : "Off"}
    </button>
  );
}
