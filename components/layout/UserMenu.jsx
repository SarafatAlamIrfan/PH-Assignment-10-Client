"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiGrid, FiLogOut, FiUser } from "react-icons/fi";
import { signOut } from "@/lib/auth-client";
import { removeToken } from "@/lib/api";
import { avatarFallback } from "@/lib/utils";

export default function UserMenu({ user }) {
  const router = useRouter();

  const handleLogout = async () => {
    await removeToken();
    await signOut();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="avatar cursor-pointer" aria-label="Account menu">
        <div className="w-9 rounded-full ring-2 ring-primary/30 hover:ring-primary transition">
          <img
            src={user.image || avatarFallback + encodeURIComponent(user.name)}
            alt={user.name}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu dropdown-content z-50 mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
      >
        <li className="px-3 py-2">
          <p className="p-0 font-semibold hover:bg-transparent cursor-default block">{user.name}</p>
          <p className="p-0 text-xs text-base-content/60 hover:bg-transparent cursor-default block capitalize">
            {user.role}
          </p>
        </li>
        <div className="divider my-0" />
        <li>
          <Link href="/dashboard">
            <FiGrid /> Dashboard
          </Link>
        </li>
        <li>
          <Link href="/dashboard/profile">
            <FiUser /> Profile
          </Link>
        </li>
        <li>
          <button onClick={handleLogout} className="text-error">
            <FiLogOut /> Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
