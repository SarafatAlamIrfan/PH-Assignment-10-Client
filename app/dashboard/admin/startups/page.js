"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiCheck, FiHome, FiTrash2, FiX } from "react-icons/fi";
import useApi from "@/lib/useApi";
import useDebounce from "@/lib/useDebounce";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const tabs = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function ManageStartupsPage() {
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [removing, setRemoving] = useState(null);
  const [preview, setPreview] = useState(null);
  const debounced = useDebounce(search);

  const query = new URLSearchParams({ page, limit: 10 });
  if (status) query.set("status", status);
  if (debounced) query.set("search", debounced);
  const { data, loading, reload } = useApi(`/admin/startups?${query}`);

  const changeStatus = async (startup, next) => {
    try {
      await api(`/admin/startups/${startup._id}/status`, { method: "PATCH", body: { status: next } });
      toast.success(next === "approved" ? `${startup.startup_name} approved` : `${startup.startup_name} rejected`);
      setPreview(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const remove = async () => {
    try {
      await api(`/admin/startups/${removing._id}`, { method: "DELETE" });
      toast.success(`${removing.startup_name} removed`);
      setRemoving(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <DashboardHeader title="Manage startups" text="Approve new startups before they go live, or remove ones that break the rules." />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div role="tablist" className="tabs tabs-box w-fit bg-base-100">
          {tabs.map((t) => (
            <button key={t.label} role="tab" className={`tab ${status === t.value ? "tab-active" : ""}`} onClick={() => { setStatus(t.value); setPage(1); }}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="lg:ml-auto lg:w-80">
          <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search startups" />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : data.startups.length === 0 ? (
        <EmptyState icon={<FiHome />} title="No startups here" text={status === "pending" ? "Nothing is waiting for review." : "Try another filter."} />
      ) : (
        <>
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Startup</th>
                  <th>Founder</th>
                  <th>Industry</th>
                  <th>Created</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.startups.map((s) => (
                  <tr key={s._id} className="hover:bg-base-200/50">
                    <td>
                      <button className="flex items-center gap-3 text-left" onClick={() => setPreview(s)}>
                        <img src={s.logo} alt="" className="h-10 w-10 rounded-lg border border-base-300 object-cover" />
                        <span className="font-semibold hover:text-primary">{s.startup_name}</span>
                      </button>
                    </td>
                    <td>
                      <p>{s.founder_name}</p>
                      <p className="text-xs text-base-content/60">{s.founder_email}</p>
                    </td>
                    <td>{s.industry}</td>
                    <td>{formatDate(s.created_at)}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td>
                      <div className="flex justify-end gap-1">
                        {s.status !== "approved" && (
                          <button className="btn btn-success btn-xs" onClick={() => changeStatus(s, "approved")}><FiCheck /> Approve</button>
                        )}
                        {s.status === "pending" && (
                          <button className="btn btn-outline btn-xs" onClick={() => changeStatus(s, "rejected")}><FiX /> Reject</button>
                        )}
                        <button className="btn btn-ghost btn-xs text-error" onClick={() => setRemoving(s)} title="Remove startup"><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </div>
        </>
      )}

      {preview && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box max-w-xl">
            <div className="flex items-center gap-4">
              <img src={preview.logo} alt="" className="h-16 w-16 rounded-xl border border-base-300 object-cover" />
              <div>
                <h3 className="font-display text-xl font-bold">{preview.startup_name}</h3>
                <p className="text-sm text-base-content/60">{preview.industry}, {preview.funding_stage}</p>
              </div>
              <span className="ml-auto"><StatusBadge status={preview.status} /></span>
            </div>
            <p className="mt-5 whitespace-pre-line text-sm text-base-content/80">{preview.description}</p>
            <p className="mt-4 text-sm"><span className="text-base-content/60">Founder:</span> {preview.founder_name} ({preview.founder_email})</p>
            <p className="text-sm"><span className="text-base-content/60">Team size needed:</span> {preview.team_size_needed}</p>
            <div className="modal-action">
              <button className="btn btn-ghost" onClick={() => setPreview(null)}>Close</button>
              {preview.status !== "rejected" && preview.status !== "approved" && (
                <button className="btn btn-outline" onClick={() => changeStatus(preview, "rejected")}>Reject</button>
              )}
              {preview.status !== "approved" && (
                <button className="btn btn-success" onClick={() => changeStatus(preview, "approved")}>Approve</button>
              )}
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setPreview(null)} />
        </div>
      )}

      <ConfirmModal
        open={!!removing}
        title={`Remove ${removing?.startup_name}?`}
        message="The startup, its opportunities and all applications will be deleted. The founder is notified."
        confirmLabel="Remove startup"
        onConfirm={remove}
        onClose={() => setRemoving(null)}
      />
    </div>
  );
}
