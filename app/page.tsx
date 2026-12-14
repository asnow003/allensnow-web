import { EntryCard, PageHeader } from "@/components/lcars/Panels";
import HashRedirect from "@/components/HashRedirect";
import { entries } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HashRedirect />
      <PageHeader
        title="Main Directory"
        code="00-0001"
        color="orange"
        summary="Projects, games, apps and the occasional experiment. Select a record to access it."
      />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((e, i) => (
          <EntryCard key={e.slug} entry={e} index={i} />
        ))}
      </div>
    </>
  );
}
