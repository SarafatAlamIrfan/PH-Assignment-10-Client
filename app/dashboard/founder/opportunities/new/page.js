"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import PremiumCard from "@/components/dashboard/PremiumCard";
import OpportunityForm from "@/components/forms/OpportunityForm";
import { FREE_OPPORTUNITY_LIMIT } from "@/lib/constants";

export default function AddOpportunityPage() {
  const router = useRouter();
  const { data: stats, loading } = useApi("/founder/stats");

  if (loading) return <Loader />;

  if (!stats.startup) {
    return (
      <EmptyState
        title="Create your startup first"
        text="Opportunities belong to a startup. Set up your startup profile, then come back here."
        actionLabel="Create startup"
        actionHref="/dashboard/founder/startup"
      />
    );
  }

  const limitReached = !stats.isPremium && stats.totalOpportunities >= FREE_OPPORTUNITY_LIMIT;

  const handleSubmit = async (form) => {
    try {
      await api("/opportunities", { method: "POST", body: form });
      toast.success("Opportunity published");
      router.push("/dashboard/founder/opportunities");
    } catch (error) {
      if (error.code === "PREMIUM_REQUIRED") {
        toast.error("Upgrade to Premium to post more opportunities");
        router.push("/dashboard/founder/premium");
        return;
      }
      toast.error(error.message);
    }
  };

  return (
    <div className="max-w-3xl">
      <DashboardHeader title="Add opportunity" text={`Open a role at ${stats.startup.startup_name}.`} />

      {!stats.isPremium && (
        <div className="mb-6">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Free plan</span>
            <span className="text-base-content/60">
              {Math.min(stats.totalOpportunities, FREE_OPPORTUNITY_LIMIT)} of {FREE_OPPORTUNITY_LIMIT} opportunities used
            </span>
          </div>
          <progress className="progress progress-primary mt-2" value={stats.totalOpportunities} max={FREE_OPPORTUNITY_LIMIT} />
        </div>
      )}

      {limitReached ? (
        <PremiumCard />
      ) : (
        <div className="rounded-box border border-base-300 bg-base-100 p-6">
          <OpportunityForm submitLabel="Publish opportunity" onSubmit={handleSubmit} />
        </div>
      )}

      {stats.startup.status !== "approved" && (
        <p className="mt-4 text-sm text-base-content/60">
          Your startup is {stats.startup.status}. Roles you add now go live after approval.{" "}
          <Link href="/dashboard/founder/startup" className="link">View status</Link>
        </p>
      )}
    </div>
  );
}
