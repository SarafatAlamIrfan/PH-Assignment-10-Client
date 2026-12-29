"use client";

import Link from "next/link";
import { FiBriefcase, FiCheckCircle, FiClock, FiInbox } from "react-icons/fi";
import useApi from "@/lib/useApi";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard from "@/components/dashboard/ChartCard";
import { AreaStatChart, BarStatChart, chartColors } from "@/components/dashboard/Charts";
import { avatarFallback } from "@/lib/utils";
import { FREE_OPPORTUNITY_LIMIT } from "@/lib/constants";

export default function FounderOverview() {
  const { data, loading, error } = useApi("/founder/stats");

  if (loading) return <Loader label="Loading your dashboard..." />;
  if (error) return <p className="text-error">{error.message}</p>;

  return (
    <div>
      <DashboardHeader title="Overview" text="How your startup and hiring are doing.">
        <Link href="/dashboard/founder/opportunities/new" className="btn btn-primary btn-sm">
          Add opportunity
        </Link>
      </DashboardHeader>

      {!data.startup ? (
        <div className="mb-6 rounded-box border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold">Start by creating your startup profile</p>
          <p className="text-sm text-base-content/70">You can post opportunities once your startup exists.</p>
          <Link href="/dashboard/founder/startup" className="btn btn-primary btn-sm mt-3">Create startup</Link>
        </div>
      ) : data.startup.status !== "approved" ? (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-box border border-warning/40 bg-warning/10 p-5">
          <StatusBadge status={data.startup.status} />
          <p className="text-sm">
            {data.startup.status === "pending"
              ? `${data.startup.startup_name} is waiting for admin approval. Your roles become public once it is approved.`
              : `${data.startup.startup_name} was not approved. Update the details to send it for review again.`}
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total opportunities" value={data.totalOpportunities} icon={<FiBriefcase />}
          hint={data.isPremium ? "Premium: unlimited posts" : `${Math.max(FREE_OPPORTUNITY_LIMIT - data.totalOpportunities, 0)} free posts left`} />
        <StatCard label="Total applications" value={data.totalApplications} icon={<FiInbox />} />
        <StatCard label="Accepted members" value={data.acceptedMembers} icon={<FiCheckCircle />} tone="success" />
        <StatCard label="Waiting for review" value={data.pending} icon={<FiClock />} tone="accent" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <ChartCard title="Team analytics" text="Applications and accepted members for each role">
          {data.perRole.length === 0 ? (
            <div className="grid h-full place-items-center text-sm text-base-content/50">Post a role to see analytics</div>
          ) : (
            <BarStatChart
              data={data.perRole}
              xKey="role"
              bars={[
                { key: "applications", name: "Applications", color: chartColors.primary },
                { key: "accepted", name: "Accepted", color: chartColors.success },
              ]}
            />
          )}
        </ChartCard>
        <ChartCard title="Applications over time" text="Last 6 months">
          <AreaStatChart data={data.monthly} xKey="month" dataKey="count" name="Applications" />
        </ChartCard>
      </div>

      <div className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
        <h2 className="font-display text-lg font-bold">Your team</h2>
        {data.team.length === 0 ? (
          <p className="mt-2 text-sm text-base-content/60">Accepted applicants will appear here.</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.team.map((member) => (
              <li key={member.email + member.role} className="flex items-center gap-3 rounded-xl border border-base-300 p-3">
                <img src={member.image || avatarFallback + encodeURIComponent(member.name)} alt={member.name} className="h-10 w-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{member.name}</p>
                  <p className="truncate text-xs text-base-content/60">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
