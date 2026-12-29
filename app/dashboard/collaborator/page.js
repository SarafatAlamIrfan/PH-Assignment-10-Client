"use client";

import Link from "next/link";
import { FiBookmark, FiCheckCircle, FiClock, FiFileText } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { useSession } from "@/lib/auth-client";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard from "@/components/dashboard/ChartCard";
import { AreaStatChart, DonutChart, chartColors } from "@/components/dashboard/Charts";

export default function CollaboratorOverview() {
  const { data: session } = useSession();
  const { data, loading, error } = useApi("/collaborator/stats");

  if (loading) return <Loader label="Loading your dashboard..." />;
  if (error) return <p className="text-error">{error.message}</p>;

  return (
    <div>
      <DashboardHeader title="Overview" text="Your applications at a glance.">
        <Link href="/opportunities" className="btn btn-primary btn-sm">Find opportunities</Link>
      </DashboardHeader>

      {!session?.user?.skills && (
        <div className="mb-6 rounded-box border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold">Add your skills to see match scores</p>
          <p className="text-sm text-base-content/70">We compare your skills with each role so you know where you fit best.</p>
          <Link href="/dashboard/profile" className="btn btn-primary btn-sm mt-3">Update profile</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Applications sent" value={data.totalApplications} icon={<FiFileText />} />
        <StatCard label="Waiting for reply" value={data.pending} icon={<FiClock />} tone="accent" />
        <StatCard label="Accepted" value={data.accepted} icon={<FiCheckCircle />} tone="success" />
        <StatCard label="Saved startups" value={data.bookmarks} icon={<FiBookmark />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <ChartCard title="Application status">
          <DonutChart
            data={[
              { name: "Pending", value: data.pending, color: chartColors.accent },
              { name: "Accepted", value: data.accepted, color: chartColors.success },
              { name: "Rejected", value: data.rejected, color: chartColors.error },
            ]}
          />
        </ChartCard>
        <ChartCard title="Applications over time" text="Last 6 months">
          <AreaStatChart data={data.monthly} xKey="month" dataKey="count" name="Applications" />
        </ChartCard>
      </div>

      <div className="mt-6 rounded-box border border-base-300 bg-base-100 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Recent applications</h2>
          <Link href="/dashboard/collaborator/applications" className="btn btn-ghost btn-xs">View all</Link>
        </div>
        {data.recent.length === 0 ? (
          <p className="mt-2 text-sm text-base-content/60">You have not applied anywhere yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-base-300">
            {data.recent.map((a) => (
              <li key={a._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{a.role_title}</p>
                  <p className="text-sm text-base-content/60">{a.startup_name}, {formatDate(a.applied_at)}</p>
                </div>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
