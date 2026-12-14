"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bg, entries, entryHref, type LcarsColor } from "@/lib/content";

interface NavItem {
  href: string;
  label: string;
  code: string;
  color: LcarsColor;
  external: boolean;
}

const items: NavItem[] = [
  { href: "/", label: "Home", code: "00-0001", color: "orange", external: false },
  ...entries.map((e) => ({
    href: entryHref(e),
    label: e.short,
    code: e.code,
    color: e.color,
    external: !!e.external,
  })),
];

function useActive() {
  const path = usePathname().replace(/\/$/, "") || "/";
  return (href: string) => href === path;
}

/** Sidebar buttons: tall LCARS blocks, label tucked into the bottom-right corner. */
export function SideNav() {
  const isActive = useActive();
  return (
    <nav aria-label="Main" className="hidden flex-col gap-[var(--gap)] md:flex">
      {items.map((item, i) => {
        const active = isActive(item.href);
        const className = `group relative flex h-16 animate-panel-in flex-col justify-between px-3 pb-1.5 pt-1 text-black transition-[filter] duration-150 hover:brightness-125 active:brightness-75 ${
          active ? "animate-blink-active bg-lcars-butter" : bg[item.color]
        }`;
        const content = (
          <>
            <span className="text-xs tracking-widest opacity-70">{item.code}</span>
            <span className="text-right text-lg uppercase leading-none tracking-wider">{item.label}</span>
          </>
        );
        const style = { animationDelay: `${120 + i * 60}ms` };
        return item.external ? (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
            {content}
          </a>
        ) : (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={className} style={style}>
            {content}
          </Link>
        );
      })}
    </nav>
  );
}

/** On phones the sidebar is a thin rail, so navigation becomes a grid of pills above the content. */
export function MobileNav() {
  const isActive = useActive();
  return (
    <nav aria-label="Main" className="mb-6 grid grid-cols-2 gap-[var(--gap)] min-[420px]:grid-cols-3 md:hidden">
      {items.map((item) => {
        const active = isActive(item.href);
        const className = `lcars-pill h-10 w-full text-sm ${active ? "bg-lcars-butter" : bg[item.color]}`;
        return item.external ? (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
            {item.label}
          </a>
        ) : (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={className}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
