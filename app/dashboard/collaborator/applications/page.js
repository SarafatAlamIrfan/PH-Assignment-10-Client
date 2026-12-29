"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiFileText } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function MyApplicationsPage() {
  const { data, setData, loading } = useApi("/my-applications");
  const [withdrawing, setWithdrawing] = useState(null);

  const withdraw = async () => {
    try {
      await api(`/applications/${withdrawing._id}`, { method: "DELETE" });
      setData(data.filter((a) => a._id !== withdrawing._id));
      toast.success("Application withdrawn");
    } catch (error) {
      toast.error(error.message);
    }
    setWithdrawing(null);
  };

  return (
    <div>
      <DashboardHeader title="My applications" text="Track every role you have applied to." />
      {loading ? (
        <Loader />
      ) : data.length === 0 ? (
        <EmptyState icon={<FiFileText />} title="No applications yet" text="Find a role that fits your skills and apply with your portfolio." actionLabel="Browse opportunities" actionHref="/opportunities" />
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Startup</th>
                <th>Applied</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((a) => (
                <tr key={a._id} className="hover:bg-base-200/50">
                  <td>
                    <Link href={`/opportunities/${a.opportunity_id}`} className="font-semibold hover:text-primary">{a.role_title}</Link>
                  </td>
                  <td>
                    <Link href={`/startups/${a.startup_id}`} className="hover:text-primary">{a.startup_name}</Link>
                  </td>
                  <td>{formatDate(a.applied_at)}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td className="text-right">
                    {a.status === "pending" ? (
                      <button className="btn btn-ghost btn-xs text-error" onClick={() => setWithdrawing(a)}>Withdraw</button>
                    ) : (
                      <span className="text-xs text-base-content/50">Reviewed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!withdrawing}
        title="Withdraw this application?"
        message={`Your application for ${withdrawing?.role_title} at ${withdrawing?.startup_name} will be removed.`}
        confirmLabel="Withdraw"
        onConfirm={withdraw}
        onClose={() => setWithdrawing(null)}
      />
    </div>
  );
}
