import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader, PillLink, Sections } from "@/components/lcars/Panels";
import { pages } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = pages.find((p) => p.slug === params.slug);
  if (!page) return {};
  return { title: page.label, description: page.summary, alternates: { canonical: `/${page.slug}` } };
}

export default function EntryPage({ params }: { params: { slug: string } }) {
  const page = pages.find((p) => p.slug === params.slug);
  if (!page) notFound();
  return (
    <>
      <PageHeader title={page.label} summary={page.summary} code={page.code} color={page.color} />
      {page.slug === "about" && <PersonnelFile />}
      <Sections sections={page.sections ?? []} />
      <div className="mt-12">
        <PillLink link={{ label: "Return to directory", href: "/" }} color="violet" />
      </div>
    </>
  );
}

function PersonnelFile() {
  return (
    <div className="mb-12 flex max-w-3xl flex-wrap items-stretch gap-[var(--gap)] animate-panel-in">
      <div className="relative h-40 w-40 overflow-hidden rounded-l-[2.5rem] border-4 border-lcars-peach md:h-48 md:w-48">
        <Image src="/images/avatar.png" alt="Allen Snow" fill sizes="192px" className="object-cover" priority />
      </div>
      <dl className="flex min-w-48 flex-1 flex-col justify-center gap-1 rounded-r-[2.5rem] bg-neutral-950 px-6 py-4 text-lg uppercase tracking-wider">
        {[
          ["Name", "Allen Snow"],
          ["Interests", "Family · Technology · Learning"],
          ["Disciplines", "Software · Games · 3D modeling"],
          ["Status", "Active"],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-3">
            <dt className="w-28 shrink-0 text-lcars-violet">{k}</dt>
            <dd className="text-lcars-tan">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
