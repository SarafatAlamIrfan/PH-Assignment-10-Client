import Link from "next/link";
import { notFound } from "next/navigation";
import { FiCalendar, FiGlobe, FiMapPin, FiUsers } from "react-icons/fi";
import { serverFetch } from "@/lib/server-api";
import { avatarFallback, formatDate } from "@/lib/utils";
import OpportunityCard from "@/components/cards/OpportunityCard";
import BookmarkButton from "@/components/cards/BookmarkButton";
import EmptyState from "@/components/ui/EmptyState";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const startup = await serverFetch(`/startups/${id}`);
  return { title: startup?.startup_name || "Startup" };
}

export default async function StartupDetailsPage({ params }) {
  const { id } = await params;
  const startup = await serverFetch(`/startups/${id}`);
  if (!startup) notFound();

  const openRoles = startup.opportunities.filter((o) => new Date(o.deadline) >= new Date());
  const facts = [
    { icon: <FiUsers />, label: "Team size needed", value: `${startup.team_size_needed} people` },
    { icon: <FiMapPin />, label: "Location", value: startup.location || "Remote friendly" },
    { icon: <FiCalendar />, label: "Listed on", value: formatDate(startup.created_at) },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-col gap-6 rounded-box border border-base-300 bg-base-100 p-6 sm:flex-row sm:items-center sm:p-8">
            <img
              src={startup.logo}
              alt={`${startup.startup_name} logo`}
              className="h-24 w-24 shrink-0 rounded-2xl border border-base-300 object-cover"
            />
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{startup.startup_name}</h1>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                  {startup.industry}
                </span>
                <span className="rounded-full bg-base-200 px-3 py-1 font-medium">{startup.funding_stage}</span>
              </div>
            </div>
            <BookmarkButton startupId={startup._id} />
          </div>

          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold">About</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-base-content/80">{startup.description}</p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">
              Open roles <span className="text-base-content/50">({openRoles.length})</span>
            </h2>
            <div className="mt-4">
              {openRoles.length === 0 ? (
                <EmptyState title="No open roles right now" text="Save this startup and check back later." />
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {openRoles.map((opportunity) => (
                    <OpportunityCard key={opportunity._id} opportunity={opportunity} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <p className="text-sm font-semibold text-base-content/60">Founder</p>
            <div className="mt-3 flex items-center gap-3">
              <img
                src={startup.founder?.image || avatarFallback + encodeURIComponent(startup.founder_name)}
                alt={startup.founder_name}
                className="h-12 w-12 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-semibold">{startup.founder_name}</p>
                <p className="text-sm text-base-content/60">{startup.founder_email}</p>
              </div>
            </div>
            {startup.founder?.bio && <p className="mt-4 text-sm text-base-content/70">{startup.founder.bio}</p>}
          </div>

          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <ul className="space-y-4">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-base-200 text-primary">
                    {fact.icon}
                  </span>
                  <div>
                    <p className="text-xs text-base-content/60">{fact.label}</p>
                    <p className="font-semibold">{fact.value}</p>
                  </div>
                </li>
              ))}
              {startup.website && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-base-200 text-primary">
                    <FiGlobe />
                  </span>
                  <a href={startup.website} target="_blank" rel="noreferrer" className="truncate font-semibold text-primary hover:underline">
                    {startup.website.replace(/^https?:\/\//, "")}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <p className="text-sm font-semibold text-base-content/60">Team so far</p>
            {startup.team.length === 0 ? (
              <p className="mt-3 text-sm text-base-content/60">No members have joined yet. Be the first.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {startup.team.map((member) => (
                  <li key={member._id} className="flex items-center gap-3">
                    <img
                      src={member.applicant_image || avatarFallback + encodeURIComponent(member.applicant_name)}
                      alt={member.applicant_name}
                      className="h-9 w-9 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-sm font-semibold">{member.applicant_name}</p>
                      <p className="text-xs text-base-content/60">{member.role_title}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link href="/startups" className="btn btn-ghost btn-sm">
            Back to all startups
          </Link>
        </aside>
      </div>
    </div>
  );
}
