"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiAlertCircle, FiCheck } from "react-icons/fi";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState(sessionId ? "" : "Missing payment session.");
  const started = useRef(false);

  useEffect(() => {
    if (!sessionId || started.current) return;
    started.current = true;
    api("/payments/confirm", { method: "POST", body: { sessionId } })
      .then(setPayment)
      .catch((err) => setError(err.message));
  }, [sessionId]);

  if (error) {
    return (
      <div className="text-center">
        <FiAlertCircle className="mx-auto text-5xl text-error" />
        <h1 className="mt-4 font-display text-3xl font-bold">We could not confirm this payment</h1>
        <p className="mt-2 text-base-content/70">{error}</p>
        <Link href="/dashboard/founder/premium" className="btn btn-primary mt-6">Back to Premium</Link>
      </div>
    );
  }

  if (!payment) return <Loader label="Confirming your payment with Stripe..." />;

  return (
    <div className="text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success text-3xl text-success-content">
        <FiCheck />
      </span>
      <h1 className="mt-5 font-display text-3xl font-bold sm:text-4xl">Payment successful</h1>
      <p className="mt-2 text-base-content/70">You are now a Premium Founder and can post unlimited opportunities.</p>

      <dl className="mx-auto mt-8 grid max-w-md gap-3 rounded-box border border-base-300 bg-base-100 p-5 text-left text-sm">
        {[
          ["Plan", payment.plan],
          ["Amount", `$${payment.amount}`],
          ["Transaction ID", payment.transaction_id],
          ["Date", formatDate(payment.paid_at)],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-base-content/60">{label}</dt>
            <dd className="truncate font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/founder/opportunities/new" className="btn btn-primary">Post an opportunity</Link>
        <Link href="/dashboard/founder" className="btn btn-ghost">Go to dashboard</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <Suspense fallback={<Loader />}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
