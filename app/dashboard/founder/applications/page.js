"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck, FiExternalLink, FiInbox, FiX } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import { avatarFallback, formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const tabs = ["all", "pending", "accepted", "rejected"];

function ApplicationsList() {
  const params = useSearchParams();
  const opportunity = params.get("opportunity");
  const [tab, setTab] = useState("all");
  const { data, setData, loading } = useApi(
    `/founder/applications${opportunity ? `?opportunity=${opportunity}` : ""}`
  );
  const [working, setWorking] = useState(null);

  const changeStatus = async (application, status) => {
    setWorking(application._id);
    try {
      await api(`/applications/${application._id}/status`, { method: "PATCH", body: { status } });
      setData(data.map((a) => (a._id === application._id ? { ...a, status } : a)));
      toast.success(status === "accepted" ? `${application.applicant_name} accepted` : "Application rejected");
    } catch (error) {
      toast.error(error.message);
    }
    setWorking(null);
  };

  if (loading) return <Loader label="Loading applications..." />;

  const list = tab === "all" ? data : data.filter((a) => a.status === tab);
  const count = (status) => data.filter((a) => a.status === status).length;

  return (
    <>
      <div role="tablist" className="tabs tabs-box mb-6 w-fit bg-base-100">
        {tabs.map((t) => (
          <button key={t} role="tab" className={`tab capitalize ${tab === t ? "tab-active" : ""}`} onClick={() => setTab(t)}>
            {t} <span className="ml-1.5 text-xs opacity-60">{t === "all" ? data.length : count(t)}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState icon={<FiInbox />} title="No applications here" text="New applications for your roles will show up in this list." />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {list.map((a) => (
            <article key={a._id} className="flex flex-col rounded-box border border-base-300 bg-base-100 p-5">
              <div className="flex items-start gap-3">
                <img src={a.applicant_image || avatarFallback + encodeURIComponent(a.applicant_name)} alt="" className="h-11 w-11 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{a.applicant_name}</p>
                  <p className="truncate text-sm text-base-content/60">{a.applicant_email}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
              <p className="mt-4 text-sm">
                Applied for <span className="font-semibold">{a.role_title}</span> on {formatDate(a.applied_at)}
              </p>
              <p className="mt-3 whitespace-pre-line rounded-xl bg-base-200 p-3 text-sm text-base-content/80">{a.motivation}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                <a href={a.portfolio_link} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  Portfolio <FiExternalLink />
                </a>
                {a.status === "pending" && (
                  <div className="ml-auto flex gap-2">
                    <button className="btn btn-outline btn-error btn-sm" disabled={working === a._id} onClick={() => changeStatus(a, "rejected")}>
                      <FiX /> Reject
                    </button>
                    <button className="btn btn-success btn-sm" disabled={working === a._id} onClick={() => changeStatus(a, "accepted")}>
                      <FiCheck /> Accept
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default function FounderApplicationsPage() {
  return (
    <div>
      <DashboardHeader title="Applications" text="Review people who applied to your roles. They are notified when you accept or reject." />
      <Suspense fallback={<Loader />}>
        <ApplicationsList />
      </Suspense>
    </div>
  );
}
