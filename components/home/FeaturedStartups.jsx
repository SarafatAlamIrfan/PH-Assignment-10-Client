import { serverFetch } from "@/lib/server-api";
import StartupCard from "@/components/cards/StartupCard";
import EmptyState from "@/components/ui/EmptyState";
import SectionHeader from "./SectionHeader";

export default async function FeaturedStartups() {
  const data = await serverFetch("/startups?limit=6");
  const startups = data?.startups || [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeader
        title="Featured startups"
        text="The newest teams on StartupForge and the number of people each one is looking for."
        linkLabel="See all startups"
        linkHref="/startups"
      />
      {startups.length === 0 ? (
        <EmptyState title="No startups yet" text="Approved startups will show up here." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {startups.map((startup) => (
            <StartupCard key={startup._id} startup={startup} />
          ))}
        </div>
      )}
    </section>
  );
}
