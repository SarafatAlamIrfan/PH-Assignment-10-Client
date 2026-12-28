import { Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import Loader from "@/components/ui/Loader";
import StartupBrowser from "./StartupBrowser";

export const metadata = { title: "Browse Startups" };

export default function StartupsPage() {
  return (
    <>
      <PageHeader
        title="Browse startups"
        text="Early-stage teams looking for co-founders and first hires. Filter by industry to find your kind of problem."
      />
      <Suspense fallback={<Loader />}>
        <StartupBrowser />
      </Suspense>
    </>
  );
}
