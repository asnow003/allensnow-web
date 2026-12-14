import { PageHeader, PillLink } from "@/components/lcars/Panels";

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Record Not Found"
        code="ERR-404"
        color="red"
        summary="The requested record is not in the library computer. It may have been moved or retired."
      />
      <PillLink link={{ label: "Return to directory", href: "/" }} color="orange" />
    </>
  );
}
