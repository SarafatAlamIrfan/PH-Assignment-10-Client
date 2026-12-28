import { serverFetch } from "@/lib/server-api";
import OpportunityCard from "@/components/cards/OpportunityCard";
import EmptyState from "@/components/ui/EmptyState";
import SectionHeader from "./SectionHeader";

export default async function FeaturedOpportunities() {
  const data = await serverFetch("/opportunities?limit=6&open=true");
  const opportunities = data?.opportunities || [];

  return (
    <section className="border-y border-base-300 bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeader
          title="Latest opportunities"
          text="Roles founders opened this week. Apply before the deadline with your portfolio and a short note."
          linkLabel="See all opportunities"
          linkHref="/opportunities"
        />
        {opportunities.length === 0 ? (
          <EmptyState title="No open roles right now" text="New opportunities will show up here." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity._id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
