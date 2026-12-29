"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiEdit2, FiExternalLink, FiTrash2 } from "react-icons/fi";
import useApi from "@/lib/useApi";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import Loader from "@/components/ui/Loader";
import StatusBadge from "@/components/ui/StatusBadge";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StartupForm from "@/components/forms/StartupForm";

const statusText = {
  pending: "Waiting for admin approval. You can already add opportunities, they go live after approval.",
  approved: "Live on StartupForge. Collaborators can find it and apply to your roles.",
  rejected: "Not approved. Update the details and it will be reviewed again.",
};

export default function MyStartupPage() {
  const { data: session } = useSession();
  const { data: startup, loading, reload } = useApi("/my-startup");
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (loading) return <Loader label="Loading your startup..." />;

  const create = async (form) => {
    try {
      await api("/startups", { method: "POST", body: form });
      toast.success("Startup created and sent for review");
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const update = async (form) => {
    try {
      await api(`/startups/${startup._id}`, { method: "PATCH", body: form });
      toast.success("Startup updated");
      setEditing(false);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const remove = async () => {
    try {
      await api(`/startups/${startup._id}`, { method: "DELETE" });
      toast.success("Startup deleted");
      setConfirmDelete(false);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!startup) {
    return (
      <div className="max-w-3xl">
        <DashboardHeader title="Create your startup" text="This is what collaborators see before they apply. Our team reviews every new startup." />
        <div className="rounded-box border border-base-300 bg-base-100 p-6">
          <StartupForm founderEmail={session?.user?.email || ""} submitLabel="Create startup" onSubmit={create} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <DashboardHeader title="My startup" text="Update your startup profile or remove it.">
        {!editing && (
          <>
            <button className="btn btn-outline btn-sm" onClick={() => setEditing(true)}><FiEdit2 /> Update</button>
            <button className="btn btn-outline btn-error btn-sm" onClick={() => setConfirmDelete(true)}><FiTrash2 /> Delete</button>
          </>
        )}
      </DashboardHeader>

      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-box border border-base-300 bg-base-100 p-4">
        <StatusBadge status={startup.status} />
        <p className="text-sm text-base-content/75">{statusText[startup.status]}</p>
        {startup.status === "approved" && (
          <Link href={`/startups/${startup._id}`} className="btn btn-ghost btn-xs ml-auto">
            View public page <FiExternalLink />
          </Link>
        )}
      </div>

      {editing ? (
        <div className="rounded-box border border-base-300 bg-base-100 p-6">
          <StartupForm initial={startup} founderEmail={startup.founder_email} submitLabel="Save changes" onSubmit={update} />
          <button className="btn btn-ghost btn-sm mt-3" onClick={() => setEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div className="rounded-box border border-base-300 bg-base-100 p-6">
          <div className="flex items-center gap-5">
            <img src={startup.logo} alt="" className="h-20 w-20 rounded-2xl border border-base-300 object-cover" />
            <div>
              <h2 className="font-display text-2xl font-bold">{startup.startup_name}</h2>
              <p className="text-sm text-base-content/60">{startup.founder_email}</p>
            </div>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Industry", startup.industry],
              ["Funding stage", startup.funding_stage],
              ["Team size needed", startup.team_size_needed],
              ["Location", startup.location || "Not set"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-base-200 p-3">
                <dt className="text-xs text-base-content/60">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 whitespace-pre-line text-base-content/80">{startup.description}</p>
        </div>
      )}

      <ConfirmModal
        open={confirmDelete}
        title="Delete your startup?"
        message="This also deletes all of its opportunities and applications. This cannot be undone."
        confirmLabel="Delete startup"
        onConfirm={remove}
        onClose={() => setConfirmDelete(false)}
      />
    </div>
  );
}
