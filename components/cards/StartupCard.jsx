import Link from "next/link";
import { FiUsers } from "react-icons/fi";

export default function StartupCard({ startup }) {
  return (
    <Link
      href={`/startups/${startup._id}`}
      className="group flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-5 transition hover:border-primary/50"
    >
      <div className="flex items-start gap-4">
        <img
          src={startup.logo}
          alt={`${startup.startup_name} logo`}
          className="h-14 w-14 shrink-0 rounded-xl border border-base-300 bg-base-200 object-cover"
        />
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold group-hover:text-primary">{startup.startup_name}</h3>
          <p className="truncate text-sm text-base-content/60">by {startup.founder_name}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-base-content/75">{startup.description}</p>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs">
        <span className="rounded-full bg-primary/10 px-2.5 py-1 font-semibold text-primary">
          {startup.industry}
        </span>
        <span className="rounded-full bg-base-200 px-2.5 py-1 font-medium">{startup.funding_stage}</span>
        <span className="ml-auto flex items-center gap-1.5 font-semibold">
          <FiUsers className="text-primary" />
          {startup.team_size_needed} {startup.team_size_needed === 1 ? "person" : "people"} needed
        </span>
      </div>
    </Link>
  );
}
