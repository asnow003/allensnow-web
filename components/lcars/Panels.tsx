import Image from "next/image";
import Link from "next/link";
import { bg, isExternal, text, type Entry, type LcarsColor, type Link as LinkT, type Section } from "@/lib/content";

const SECTION_COLORS: LcarsColor[] = ["orange", "lilac", "sky", "peach", "violet", "tan"];

export function PageHeader({ title, summary, code, color }: { title: string; summary?: string; code: string; color: LcarsColor }) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="text-sm uppercase tracking-[0.3em] text-lcars-violet">Record {code}</p>
      <h1 className={`mt-1 text-4xl uppercase leading-none tracking-wide md:text-6xl ${text[color]}`}>{title}</h1>
      {summary && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-lcars-sky md:text-xl">{summary}</p>}
    </div>
  );
}

export function PillLink({ link, color = "orange" }: { link: LinkT; color?: LcarsColor }) {
  const className = `lcars-pill min-w-32 ${bg[color]}`;
  return isExternal(link.href) ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

/** A section header in LCARS form: end cap, title, then a bar running out to a rounded end. */
function SectionHeader({ title, color }: { title: string; color: LcarsColor }) {
  return (
    <div className="flex h-8 items-stretch gap-[var(--gap)]">
      <span className={`w-8 shrink-0 rounded-l-full ${bg[color]}`} />
      <h2 className={`flex items-center px-2 text-xl uppercase leading-none tracking-wider md:text-2xl ${text[color]}`}>{title}</h2>
      <span className={`min-w-6 flex-1 rounded-r-full ${bg[color]}`} />
    </div>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="flex flex-col gap-12">
      {sections.map((s, i) => {
        const color = SECTION_COLORS[i % SECTION_COLORS.length];
        return (
          <section key={s.title} className="animate-panel-in" style={{ animationDelay: `${i * 90}ms` }}>
            <SectionHeader title={s.title} color={color} />
            <div className={`ml-4 mt-4 border-l-4 pl-5 md:ml-4 md:pl-7 ${borderColor[color]}`}>
              {s.body.map((p, j) => (
                <p key={j} className="mb-3 max-w-3xl text-lg leading-relaxed text-lcars-tan last:mb-0">
                  {p}
                </p>
              ))}
              {s.buttons && (
                <div className="mt-5 flex flex-wrap gap-[var(--gap)]">
                  {s.buttons.map((b, j) => (
                    <PillLink key={b.href} link={b} color={j % 2 ? "lilac" : color === "orange" ? "gold" : "orange"} />
                  ))}
                </div>
              )}
              {s.video && (
                <div className="mt-5 aspect-video max-w-3xl overflow-hidden rounded-r-[2rem] border-4 border-lcars-violet bg-black">
                  <iframe
                    className="h-full w-full"
                    title={s.title}
                    src={s.video}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
              {s.images && (
                <div className={`mt-5 grid gap-3 ${s.images.length > 1 ? "sm:grid-cols-2 xl:grid-cols-3" : "max-w-3xl"}`}>
                  {s.images.map((img) => (
                    <a
                      key={img.src}
                      href={img.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block overflow-hidden rounded-r-2xl border-2 border-lcars-violet/60 bg-black transition-colors hover:border-lcars-butter"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={1200}
                        height={675}
                        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

const borderColor: Record<LcarsColor, string> = {
  orange: "border-lcars-orange/40",
  peach: "border-lcars-peach/40",
  tan: "border-lcars-tan/40",
  lilac: "border-lcars-lilac/40",
  violet: "border-lcars-violet/40",
  blue: "border-lcars-blue/40",
  sky: "border-lcars-sky/40",
  red: "border-lcars-red/40",
  gold: "border-lcars-gold/40",
};

/** A directory card on the home page. */
export function EntryCard({ entry, index }: { entry: Entry; index: number }) {
  const inner = (
    <>
      <div className="flex h-9 items-stretch gap-[var(--gap)]">
        <span className={`w-6 shrink-0 rounded-l-full ${bg[entry.color]}`} />
        <span
          className={`flex min-w-0 flex-1 items-center justify-end truncate px-3 text-lg uppercase tracking-wider text-black ${bg[entry.color]}`}
        >
          {entry.label}
        </span>
      </div>
      <div className="relative mt-[var(--gap)] flex gap-[var(--gap)]">
        <div className={`w-6 shrink-0 ${bg[entry.color]} opacity-60`} />
        <div className="relative aspect-[16/9] flex-1 overflow-hidden rounded-br-3xl bg-neutral-900">
          <Image
            src={entry.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        </div>
      </div>
      <div className="mt-3 flex gap-[var(--gap)] pl-[calc(1.5rem+var(--gap))]">
        <p className="line-clamp-3 flex-1 text-base leading-snug text-lcars-tan">{entry.summary}</p>
      </div>
      <p className={`mt-2 pl-[calc(1.5rem+var(--gap))] text-xs uppercase tracking-[0.3em] ${text[entry.color]}`}>
        {entry.code} · {entry.external ? "External link" : "Access record"}
      </p>
    </>
  );
  const className = "group block animate-panel-in rounded-sm transition-[filter] hover:brightness-110";
  const style = { animationDelay: `${200 + index * 90}ms` };
  return entry.external ? (
    <a href={entry.external} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {inner}
    </a>
  ) : (
    <Link href={`/${entry.slug}`} className={className} style={style}>
      {inner}
    </Link>
  );
}
