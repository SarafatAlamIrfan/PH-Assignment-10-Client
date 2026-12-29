"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiUsers } from "react-icons/fi";
import useApi from "@/lib/useApi";
import useDebounce from "@/lib/useDebounce";
import { api } from "@/lib/api";
import { avatarFallback, formatDate } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import SearchInput from "@/components/ui/SearchInput";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function ManageUsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(null);
  const debounced = useDebounce(search);

  const query = new URLSearchParams({ page, limit: 10 });
  if (debounced) query.set("search", debounced);
  if (role) query.set("role", role);
  const { data, setData, loading } = useApi(`/admin/users?${query}`);

  const toggleBlock = async () => {
    const isBlocked = !target.isBlocked;
    try {
      await api(`/admin/users/${target._id}/block`, { method: "PATCH", body: { isBlocked } });
      setData({ ...data, users: data.users.map((u) => (u._id === target._id ? { ...u, isBlocked } : u)) });
      toast.success(isBlocked ? `${target.name} is blocked` : `${target.name} is unblocked`);
    } catch (error) {
      toast.error(error.message);
    }
    setTarget(null);
  };

  return (
    <div>
      <DashboardHeader title="Manage users" text="View every account and block users who break the rules." />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by name or email" />
        <select className="select select-bordered sm:w-48" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Filter by role">
          <option value="">All roles</option>
          <option value="founder">Founders</option>
          <option value="collaborator">Collaborators</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : data.users.length === 0 ? (
        <EmptyState icon={<FiUsers />} title="No users found" text="Try another name or role." />
      ) : (
        <>
          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((u) => (
                  <tr key={u._id} className="hover:bg-base-200/50">
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={u.image || avatarFallback + encodeURIComponent(u.name)} alt="" className="h-9 w-9 rounded-full object-cover" referrerPolicy="no-referrer" />
                        <div className="min-w-0">
                          <p className="font-semibold">{u.name}</p>
                          <p className="truncate text-xs text-base-content/60">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="capitalize">
                      {u.role}
                      {u.isPremium && <span className="ml-1.5 rounded bg-accent px-1.5 text-[10px] font-bold text-accent-content">Premium</span>}
                    </td>
                    <td>{formatDate(u.createdAt)}</td>
                    <td><StatusBadge status={u.isBlocked ? "blocked" : "active"} /></td>
                    <td className="text-right">
                      {u.role !== "admin" && (
                        <button
                          className={`btn btn-xs ${u.isBlocked ? "btn-outline" : "btn-outline btn-error"}`}
                          onClick={() => setTarget(u)}
                        >
                          {u.isBlocked ? "Unblock" : "Block"}
                        </button>
                      )}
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

      <ConfirmModal
        open={!!target}
        title={target?.isBlocked ? `Unblock ${target?.name}?` : `Block ${target?.name}?`}
        message={
          target?.isBlocked
            ? "They will be able to log in and use StartupForge again."
            : "They will be logged out right away and cannot log in until you unblock them."
        }
        confirmLabel={target?.isBlocked ? "Unblock" : "Block user"}
        danger={!target?.isBlocked}
        onConfirm={toggleBlock}
        onClose={() => setTarget(null)}
      />
    </div>
  );
}
