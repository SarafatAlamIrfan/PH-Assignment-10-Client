import { Suspense } from "react";
import PageHeader from "@/components/layout/PageHeader";
import Loader from "@/components/ui/Loader";
import OpportunityBrowser from "./OpportunityBrowser";

export const metadata = { title: "Browse Opportunities" };

export default function OpportunitiesPage() {
  return (
    <>
      <PageHeader
        title="Browse opportunities"
        text="Open roles at early-stage startups. Search by the skills you have and apply with your portfolio."
      />
      <Suspense fallback={<Loader />}>
        <OpportunityBrowser />
      </Suspense>
    </>
  );
}
