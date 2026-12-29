"use client";

import { FiCreditCard } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function TransactionsPage() {
  const { data, loading } = useApi("/admin/payments");

  return (
    <div>
      <DashboardHeader title="Transactions" text="Every premium payment made through Stripe.">
        {data && (
          <div className="rounded-xl border border-base-300 bg-base-100 px-4 py-2 text-right">
            <p className="text-xs text-base-content/60">Total revenue</p>
            <p className="font-display text-xl font-bold">${data.total}</p>
          </div>
        )}
      </DashboardHeader>

      {loading ? (
        <Loader />
      ) : data.payments.length === 0 ? (
        <EmptyState icon={<FiCreditCard />} title="No transactions yet" text="Payments appear here after founders upgrade to Premium." />
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Transaction ID</th>
                <th>Payment status</th>
              </tr>
            </thead>
            <tbody>
              {data.payments.map((p) => (
                <tr key={p._id} className="hover:bg-base-200/50">
                  <td>
                    <p className="font-semibold">{p.user_name}</p>
                    <p className="text-xs text-base-content/60">{p.user_email}</p>
                  </td>
                  <td className="font-semibold">${p.amount}</td>
                  <td>{formatDate(p.paid_at)}</td>
                  <td className="max-w-[200px] truncate text-xs text-base-content/70">{p.transaction_id}</td>
                  <td><StatusBadge status={p.payment_status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
