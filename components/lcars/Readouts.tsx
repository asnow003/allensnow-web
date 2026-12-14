"use client";

import { useEffect, useState } from "react";

/**
 * A playful stardate: the year since 1946 gives the thousands (80xxx for 2026, in the spirit of
 * TNG's 4xxxx), and the fraction of the year gives the rest. Rendered after mount so the static
 * HTML and the browser agree.
 */
export function Stardate() {
  const [value, setValue] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const start = Date.UTC(now.getUTCFullYear(), 0, 1);
      const end = Date.UTC(now.getUTCFullYear() + 1, 0, 1);
      const fraction = (now.getTime() - start) / (end - start);
      setValue(((now.getUTCFullYear() - 1946) * 1000 + fraction * 1000).toFixed(1));
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{value ?? "-----.-"}</span>;
}

// Fixed pseudo-random digits, so the server and browser render the same cascade.
function digits(seed: number, count: number) {
  const out: string[] = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const len = 2 + (s % 5);
    out.push(String(s).slice(0, len).padStart(len, "0"));
  }
  return out;
}

const COLUMNS = Array.from({ length: 9 }, (_, c) => digits(c * 7919 + 47, 5));
const COLORS = ["text-lcars-sky", "text-lcars-tan", "text-lcars-orange", "text-lcars-lilac", "text-lcars-butter"];

/** The blinking columns of numbers that fill LCARS header panels. Decorative only. */
export function DataCascade() {
  return (
    <div aria-hidden className="hidden select-none gap-x-4 text-right text-sm leading-[1.35] tabular-nums lg:flex">
      {COLUMNS.map((col, c) => (
        <div key={c} className="flex flex-col">
          {col.map((n, r) => (
            <span
              key={r}
              className={`animate-cascade ${COLORS[(c + r * 2) % COLORS.length]}`}
              style={{ animationDelay: `${((c * 5 + r * 3) % 11) * 0.22}s` }}
            >
              {n}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
