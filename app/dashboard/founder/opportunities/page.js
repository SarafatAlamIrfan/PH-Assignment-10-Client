"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiBriefcase, FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import { deadlineLabel, formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import OpportunityForm from "@/components/forms/OpportunityForm";

export default function ManageOpportunitiesPage() {
  const { data, loading, reload } = useApi("/my-opportunities");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const update = async (form) => {
    try {
      await api(`/opportunities/${editing._id}`, { method: "PATCH", body: form });
      toast.success("Opportunity updated");
      setEditing(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const remove = async () => {
    try {
      await api(`/opportunities/${deleting._id}`, { method: "DELETE" });
      toast.success("Opportunity deleted");
      setDeleting(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <DashboardHeader title="Manage opportunities" text="View, update or delete the roles you have posted.">
        <Link href="/dashboard/founder/opportunities/new" className="btn btn-primary btn-sm">Add opportunity</Link>
      </DashboardHeader>

      {loading ? (
        <Loader />
      ) : data.length === 0 ? (
        <EmptyState
          icon={<FiBriefcase />}
          title="No opportunities yet"
          text="Post your first role so collaborators can apply."
          actionLabel="Add opportunity"
          actionHref="/dashboard/founder/opportunities/new"
        />
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
          <table className="table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Work type</th>
                <th>Deadline</th>
                <th>Applications</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => {
                const deadline = deadlineLabel(item.deadline);
                return (
                  <tr key={item._id} className="hover:bg-base-200/50">
                    <td>
                      <p className="font-semibold">{item.role_title}</p>
                      <p className="max-w-xs truncate text-xs text-base-content/60">{item.required_skills.join(", ")}</p>
                    </td>
                    <td>
                      <p>{item.work_type}</p>
                      <p className="text-xs text-base-content/60">{item.commitment_level}</p>
                    </td>
                    <td>
                      <p>{formatDate(item.deadline)}</p>
                      <p className={`text-xs ${deadline.closed ? "text-error" : "text-base-content/60"}`}>{deadline.text}</p>
                    </td>
                    <td>
                      <Link href={`/dashboard/founder/applications?opportunity=${item._id}`} className="link font-semibold">
                        {item.applications}
                      </Link>
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <Link href={`/opportunities/${item._id}`} className="btn btn-ghost btn-xs" title="View public page"><FiEye /></Link>
                        <button className="btn btn-ghost btn-xs" onClick={() => setEditing(item)} title="Update"><FiEdit2 /></button>
                        <button className="btn btn-ghost btn-xs text-error" onClick={() => setDeleting(item)} title="Delete"><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box max-w-2xl">
            <h3 className="mb-5 font-display text-xl font-bold">Update opportunity</h3>
            <OpportunityForm initial={editing} submitLabel="Save changes" onSubmit={update} onCancel={() => setEditing(null)} />
          </div>
          <div className="modal-backdrop" onClick={() => setEditing(null)} />
        </div>
      )}

      <ConfirmModal
        open={!!deleting}
        title="Delete this opportunity?"
        message={`"${deleting?.role_title}" and all of its applications will be removed.`}
        confirmLabel="Delete"
        onConfirm={remove}
        onClose={() => setDeleting(null)}
      />
    </div>
  );
}
