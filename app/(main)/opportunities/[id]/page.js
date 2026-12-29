import Link from "next/link";
import { notFound } from "next/navigation";
import { FiBriefcase, FiCalendar, FiClock, FiDollarSign, FiMapPin, FiUsers } from "react-icons/fi";
import { serverFetch } from "@/lib/server-api";
import { deadlineLabel, formatDate } from "@/lib/utils";
import ApplyPanel from "./ApplyPanel";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const opportunity = await serverFetch(`/opportunities/${id}`);
  return { title: opportunity ? `${opportunity.role_title} at ${opportunity.startup_name}` : "Opportunity" };
}

export default async function OpportunityDetailsPage({ params }) {
  const { id } = await params;
  const opportunity = await serverFetch(`/opportunities/${id}`);
  if (!opportunity) notFound();

  const deadline = deadlineLabel(opportunity.deadline);
  const facts = [
    { icon: <FiMapPin />, label: "Work type", value: opportunity.work_type },
    { icon: <FiBriefcase />, label: "Commitment", value: opportunity.commitment_level },
    { icon: <FiCalendar />, label: "Deadline", value: formatDate(opportunity.deadline) },
    { icon: <FiUsers />, label: "Applicants", value: opportunity.applicants },
  ];
  if (opportunity.compensation) {
    facts.push({ icon: <FiDollarSign />, label: "Compensation", value: opportunity.compensation });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <Link
            href={`/startups/${opportunity.startup_id}`}
            className="inline-flex items-center gap-3 rounded-full border border-base-300 bg-base-100 py-1.5 pl-1.5 pr-4 hover:border-primary/50"
          >
            <img src={opportunity.startup_logo} alt="" className="h-8 w-8 rounded-full object-cover" />
            <span className="text-sm font-semibold">{opportunity.startup_name}</span>
          </Link>

          <h1 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">{opportunity.role_title}</h1>
          <p className={`mt-3 flex items-center gap-2 font-semibold ${deadline.closed ? "text-error" : "text-primary"}`}>
            <FiClock /> {deadline.text}
          </p>

          <section className="mt-8">
            <h2 className="font-display text-xl font-bold">Required skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {opportunity.required_skills.map((skill) => (
                <span key={skill} className="rounded-lg border border-base-300 bg-base-100 px-3 py-1.5 text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {opportunity.description && (
            <section className="mt-8">
              <h2 className="font-display text-xl font-bold">About the role</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-base-content/80">{opportunity.description}</p>
            </section>
          )}

          <section className="mt-8 rounded-box border border-base-300 bg-base-100 p-6">
            <h2 className="font-display text-xl font-bold">About {opportunity.startup.startup_name}</h2>
            <p className="mt-2 line-clamp-3 text-base-content/75">{opportunity.startup.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{opportunity.startup.industry}</span>
              <span className="rounded-full bg-base-200 px-3 py-1">{opportunity.startup.funding_stage}</span>
            </div>
            <Link href={`/startups/${opportunity.startup_id}`} className="btn btn-outline btn-sm mt-5">
              View startup
            </Link>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <ApplyPanel opportunity={opportunity} closed={deadline.closed} />
          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <ul className="space-y-4">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-base-200 text-primary">{fact.icon}</span>
                  <div>
                    <p className="text-xs text-base-content/60">{fact.label}</p>
                    <p className="font-semibold">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
