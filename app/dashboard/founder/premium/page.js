"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck, FiStar } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const perks = [
  "Post unlimited opportunities",
  "Premium badge on your dashboard",
  "One-time payment, no subscription",
];

function PremiumContent() {
  const params = useSearchParams();
  const { data: stats, loading } = useApi("/founder/stats");
  const { data: plan } = useApi("/payments/plan");
  const { data: payments } = useApi("/payments/my");
  const [redirecting, setRedirecting] = useState(false);

  if (loading) return <Loader />;

  const checkout = async () => {
    setRedirecting(true);
    try {
      const { url } = await api("/payments/create-checkout-session", { method: "POST" });
      window.location.href = url;
    } catch (error) {
      toast.error(error.message);
      setRedirecting(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-[1.5rem] bg-secondary p-8 text-secondary-content">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-xl text-accent-content">
          <FiStar />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold">Premium Founder</h2>
        <p className="mt-1 opacity-75">For founders who are hiring more than three roles.</p>
        <p className="mt-6 font-display text-5xl font-bold">
          ${plan?.price ?? 29}
          <span className="text-base font-normal opacity-70"> one time</span>
        </p>
        <ul className="mt-6 space-y-2">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <FiCheck className="text-accent" /> {perk}
            </li>
          ))}
        </ul>
        {stats.isPremium ? (
          <p className="mt-8 rounded-xl bg-white/10 px-4 py-3 font-semibold">You are a Premium Founder</p>
        ) : (
          <button onClick={checkout} disabled={redirecting} className="btn btn-accent mt-8 w-full">
            {redirecting && <span className="loading loading-spinner loading-xs" />}
            Pay with Stripe
          </button>
        )}
        {params.get("canceled") && !stats.isPremium && (
          <p className="mt-3 text-sm opacity-80">Payment was canceled. You have not been charged.</p>
        )}
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-6">
        <h2 className="font-display text-lg font-bold">Payment history</h2>
        {!payments || payments.length === 0 ? (
          <p className="mt-2 text-sm text-base-content/60">No payments yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-base-300">
            {payments.map((p) => (
              <li key={p.transaction_id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{p.plan}</p>
                  <p className="truncate text-xs text-base-content/60">{p.transaction_id}</p>
                  <p className="text-xs text-base-content/60">{formatDate(p.paid_at)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${p.amount}</p>
                  <StatusBadge status={p.payment_status} />
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-xs text-base-content/50">
          Payments are processed by Stripe. Card details never touch our servers.
        </p>
      </div>
    </div>
  );
}

export default function PremiumPage() {
  return (
    <div className="max-w-5xl">
      <DashboardHeader title="Premium" text="Free founders can post up to 3 opportunities." />
      <Suspense fallback={<Loader />}>
        <PremiumContent />
      </Suspense>
    </div>
  );
}
