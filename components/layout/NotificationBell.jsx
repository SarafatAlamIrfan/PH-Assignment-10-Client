"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FiBell } from "react-icons/fi";
import { api } from "@/lib/api";
import { timeAgo } from "@/lib/utils";

// checks for new notifications every 30 seconds
export default function NotificationBell() {
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);

  const load = useCallback(() => {
    api("/notifications")
      .then((data) => {
        setItems(data.notifications);
        setUnread(data.unread);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    // refresh when the tab becomes active again
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  const markAllRead = async () => {
    await api("/notifications/read-all", { method: "PATCH" }).catch(() => {});
    setUnread(0);
    setItems(items.map((n) => ({ ...n, is_read: true })));
  };

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle btn-sm" aria-label="Notifications">
        <div className="indicator">
          <FiBell className="text-lg" />
          {unread > 0 && (
            <span className="indicator-item badge badge-accent badge-xs h-4 min-w-4 px-1 text-[10px] font-bold">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </div>
      </div>
      <div
        tabIndex={0}
        className="dropdown-content z-50 mt-3 w-80 rounded-box border border-base-300 bg-base-100 shadow-xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-base-300">
          <p className="font-semibold">Notifications</p>
          {unread > 0 && (
            <button onClick={markAllRead} className="text-xs text-primary hover:underline">
              Mark all as read
            </button>
          )}
        </div>
        <ul className="max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-base-content/60">
              You&apos;re all caught up.
            </li>
          ) : (
            items.map((n) => (
              <li key={n._id} className="border-b border-base-300 last:border-none">
                <Link
                  href={n.link || "/dashboard"}
                  className={`block px-4 py-3 hover:bg-base-200 ${n.is_read ? "" : "bg-primary/5"}`}
                >
                  <div className="flex items-start gap-2">
                    {!n.is_read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                    <div>
                      <p className="text-sm font-semibold">{n.title}</p>
                      <p className="text-sm text-base-content/70">{n.message}</p>
                      <p className="mt-1 text-xs text-base-content/50">{timeAgo(n.created_at)}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
