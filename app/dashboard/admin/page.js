"use client";

import { FiBriefcase, FiDollarSign, FiHome, FiUsers } from "react-icons/fi";
import useApi from "@/lib/useApi";
import Loader from "@/components/ui/Loader";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import ChartCard from "@/components/dashboard/ChartCard";
import { AreaStatChart, DonutChart, chartColors } from "@/components/dashboard/Charts";

export default function AdminOverview() {
  const { data, loading, error } = useApi("/admin/stats");

  if (loading) return <Loader label="Loading platform stats..." />;
  if (error) return <p className="text-error">{error.message}</p>;

  return (
    <div>
      <DashboardHeader title="Admin overview" text="Everything happening on StartupForge." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={data.totalUsers} icon={<FiUsers />}
          hint={`${data.usersByRole.founder} founders, ${data.usersByRole.collaborator} collaborators`} />
        <StatCard label="Total startups" value={data.totalStartups} icon={<FiHome />}
          hint={`${data.startupsByStatus.pending} waiting for approval`} tone="accent" />
        <StatCard label="Total opportunities" value={data.totalOpportunities} icon={<FiBriefcase />} />
        <StatCard label="Total revenue" value={`$${data.totalRevenue}`} icon={<FiDollarSign />} tone="success" hint="From premium upgrades" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Revenue" text="Last 6 months">
          <AreaStatChart data={data.revenue} xKey="month" dataKey="amount" name="Revenue" prefix="$" color={chartColors.success} />
        </ChartCard>
        <ChartCard title="New users" text="Sign ups in the last 6 months">
          <AreaStatChart data={data.signups} xKey="month" dataKey="count" name="Sign ups" />
        </ChartCard>
        <ChartCard title="Users by role">
          <DonutChart
            data={[
              { name: "Founders", value: data.usersByRole.founder, color: chartColors.primary },
              { name: "Collaborators", value: data.usersByRole.collaborator, color: chartColors.success },
              { name: "Admins", value: data.usersByRole.admin, color: chartColors.accent },
            ]}
          />
        </ChartCard>
        <ChartCard title="Startups by status">
          <DonutChart
            data={[
              { name: "Approved", value: data.startupsByStatus.approved, color: chartColors.success },
              { name: "Pending", value: data.startupsByStatus.pending, color: chartColors.accent },
              { name: "Rejected", value: data.startupsByStatus.rejected, color: chartColors.error },
            ]}
          />
        </ChartCard>
      </div>
    </div>
  );
}
