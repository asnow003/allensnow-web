import Link from "next/link";
import { social } from "@/lib/content";
import { MobileNav, SideNav } from "./Nav";
import { DataCascade, Stardate } from "./Readouts";
import { SoundToggle } from "./Sound";

/**
 * The LCARS console every page sits in: a header frame whose sidebar bends into a bar along its
 * bottom, then the main frame whose sidebar comes down from a bar along its top and carries the
 * navigation, closed by a footer elbow.
 */
export default function Frame({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-[var(--gap)] p-2 md:p-4">
      {/* Header frame */}
      <header className="flex">
        <div className="flex w-[calc(var(--sb)+var(--r))] shrink-0 flex-col gap-[var(--gap)]">
          <div className="h-10 w-[var(--sb)] rounded-tl-[var(--R)] bg-lcars-violet md:h-16" />
          <div className="elbow elbow-bl flex-1 bg-lcars-orange">
            <span className="absolute bottom-[calc(var(--bar)+6px)] left-0 hidden w-[var(--sb)] pr-3 text-right text-sm tracking-widest text-black md:block">
              LCARS 1701
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-1 items-start justify-between gap-6 pb-4 pl-3 md:pb-6 md:pl-6">
            <DataCascade />
            <div className="ml-auto flex flex-col items-end text-right">
              <Link
                href="/"
                className="text-[2.6rem] uppercase leading-none tracking-wide text-lcars-orange transition-[filter] hover:brightness-125 sm:text-6xl md:text-7xl"
              >
                Allen Snow
              </Link>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-lcars-sky md:text-sm">
                Personal Records · Stardate <Stardate />
              </p>
              <div className="mt-3 flex flex-wrap justify-end gap-[var(--gap)] md:mt-4">
                {social.map((s, i) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`lcars-pill h-8 px-4 text-sm md:h-9 md:text-base ${
                      ["bg-lcars-tan", "bg-lcars-lilac", "bg-lcars-peach"][i % 3]
                    }`}
                  >
                    {s.label}
                  </a>
                ))}
                <SoundToggle />
              </div>
            </div>
          </div>
          <div className="lcars-bar">
            <div className="w-1/4 bg-lcars-orange" />
            <div className="w-16 bg-lcars-lilac md:w-28" />
            <div className="flex-1 bg-lcars-tan" />
            <div className="w-10 bg-lcars-violet md:w-20" />
            <div className="w-6 rounded-r-full bg-lcars-orange md:w-10" />
          </div>
        </div>
      </header>

      {/* Main frame */}
      <div className="flex flex-1 flex-col">
        <div className="flex">
          <div className="elbow elbow-tl bg-lcars-lilac" />
          <div className="lcars-bar flex-1">
            <div className="w-1/3 bg-lcars-lilac" />
            <div className="w-12 bg-lcars-red md:w-24" />
            <div className="flex-1 bg-lcars-violet" />
            <div className="w-6 rounded-r-full bg-lcars-tan md:w-10" />
          </div>
        </div>

        <div className="flex flex-1">
          <aside className="flex w-[var(--sb)] shrink-0 flex-col gap-[var(--gap)] pt-[var(--gap)]">
            <SideNav />
            <div className="min-h-12 flex-1 bg-lcars-violet" />
            <div className="h-16 bg-lcars-tan md:h-24" />
          </aside>
          <main className="min-w-0 flex-1 animate-fade-in py-5 pl-[var(--r)] pr-1 md:py-8 md:pl-[calc(var(--r)+1rem)] md:pr-4">
            <MobileNav />
            {children}
          </main>
        </div>

        <footer className="flex">
          <div className="elbow elbow-bl mt-[var(--gap)] bg-lcars-orange" />
          <div className="lcars-bar flex-1 self-end">
            <div className="w-1/5 bg-lcars-orange" />
            <p className="flex items-center whitespace-nowrap px-2 text-[10px] uppercase leading-none tracking-[0.2em] text-lcars-tan md:text-sm">
              © {year} Allen Snow
            </p>
            <div className="flex-1 bg-lcars-peach" />
            <div className="w-6 rounded-r-full bg-lcars-lilac md:w-10" />
          </div>
        </footer>
      </div>
    </div>
  );
}
