"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiCheckCircle } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { skillMatch } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";

export default function ApplyPanel({ opportunity, closed }) {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [status, setStatus] = useState(null);
  const [checking, setChecking] = useState(false);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ portfolio_link: "", motivation: "" });

  useEffect(() => {
    if (user?.role !== "collaborator") return;
    setChecking(true);
    api(`/applications/check/${opportunity._id}`)
      .then((data) => setStatus(data.status))
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [user?.role, opportunity._id]);

  const match = user?.role === "collaborator" ? skillMatch(user.skills, opportunity.required_skills) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.motivation.trim().length < 30) {
      toast.error("Tell the founder a bit more, at least 30 characters");
      return;
    }
    setSending(true);
    try {
      await api("/applications", {
        method: "POST",
        body: { opportunity_id: opportunity._id, ...form },
      });
      toast.success("Application sent");
      setStatus("pending");
      setOpen(false);
    } catch (error) {
      toast.error(error.message);
    }
    setSending(false);
  };

  let content;
  if (isPending || checking) {
    content = <span className="loading loading-spinner text-primary" />;
  } else if (!user) {
    content = (
      <Link href={`/login?redirect=/opportunities/${opportunity._id}`} className="btn btn-primary w-full">
        Log in to apply
      </Link>
    );
  } else if (user.role !== "collaborator") {
    content = (
      <p className="text-sm text-base-content/70">
        Only collaborator accounts can apply. You are logged in as a {user.role}.
      </p>
    );
  } else if (status) {
    content = (
      <div className="flex items-center gap-2">
        <FiCheckCircle className="text-success" />
        <span className="text-sm font-semibold">You applied</span>
        <StatusBadge status={status} />
      </div>
    );
  } else if (closed) {
    content = <p className="text-sm font-semibold text-error">Applications are closed for this role.</p>;
  } else {
    content = (
      <button className="btn btn-primary w-full" onClick={() => setOpen(true)}>
        Apply now
      </button>
    );
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-6">
      {match !== null && (
        <div className="mb-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">Your skill match</span>
            <span className="font-bold text-primary">{match}%</span>
          </div>
          <progress className="progress progress-primary mt-2 w-full" value={match} max="100" />
          {!user.skills && (
            <p className="mt-1 text-xs text-base-content/60">
              Add skills to your <Link href="/dashboard/profile" className="link">profile</Link> to see a match.
            </p>
          )}
        </div>
      )}
      {content}

      {open && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box max-w-lg">
            <h3 className="font-display text-xl font-bold">Apply for {opportunity.role_title}</h3>
            <p className="text-sm text-base-content/60">at {opportunity.startup_name}</p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-control">
                  <span className="mb-1.5 text-sm font-medium">Opportunity ID</span>
                  <input className="input input-bordered input-sm w-full" value={opportunity._id} readOnly />
                </label>
                <label className="form-control">
                  <span className="mb-1.5 text-sm font-medium">Applicant email</span>
                  <input className="input input-bordered input-sm w-full" value={user.email} readOnly />
                </label>
              </div>
              <label className="form-control block">
                <span className="mb-1.5 block text-sm font-medium">Portfolio link</span>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/you or your portfolio"
                  className="input input-bordered w-full"
                  value={form.portfolio_link}
                  onChange={(e) => setForm({ ...form, portfolio_link: e.target.value })}
                />
              </label>
              <label className="form-control block">
                <span className="mb-1.5 block text-sm font-medium">Why do you want to join?</span>
                <textarea
                  required
                  rows={5}
                  placeholder="What have you built before, and why does this startup interest you?"
                  className="textarea textarea-bordered w-full"
                  value={form.motivation}
                  onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                />
                <span className="mt-1 block text-right text-xs text-base-content/50">
                  {form.motivation.length} characters
                </span>
              </label>
              <div className="modal-action">
                <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending && <span className="loading loading-spinner loading-xs" />}
                  Send application
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => !sending && setOpen(false)} />
        </div>
      )}
    </div>
  );
}
