import Link from "next/link";
import { FiClock, FiMapPin } from "react-icons/fi";
import { deadlineLabel, skillMatch } from "@/lib/utils";

export default function OpportunityCard({ opportunity, userSkills }) {
  const deadline = deadlineLabel(opportunity.deadline);
  const match = userSkills ? skillMatch(userSkills, opportunity.required_skills) : null;
  const skills = opportunity.required_skills || [];

  return (
    <Link
      href={`/opportunities/${opportunity._id}`}
      className="group flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-5 transition hover:border-primary/50"
    >
      <div className="flex items-center gap-3">
        <img
          src={opportunity.startup_logo}
          alt=""
          className="h-10 w-10 shrink-0 rounded-lg border border-base-300 object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{opportunity.startup_name}</p>
          <p className="truncate text-xs text-base-content/60">{opportunity.industry}</p>
        </div>
        {match !== null && (
          <span
            className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
              match >= 60 ? "bg-success/15 text-success" : "bg-base-200 text-base-content/70"
            }`}
            title="How many of the required skills you have"
          >
            {match}% match
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-primary">
        {opportunity.role_title}
      </h3>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-md border border-base-300 px-2 py-0.5 text-xs">
            {skill}
          </span>
        ))}
        {skills.length > 4 && (
          <span className="px-1 py-0.5 text-xs text-base-content/60">+{skills.length - 4} more</span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5 text-xs text-base-content/70">
        <span className="flex items-center gap-1">
          <FiMapPin /> {opportunity.work_type}
        </span>
        <span>{opportunity.commitment_level}</span>
        <span
          className={`ml-auto flex items-center gap-1 font-semibold ${
            deadline.closed ? "text-error" : "text-base-content"
          }`}
        >
          <FiClock /> {deadline.text}
        </span>
      </div>
    </Link>
  );
}
