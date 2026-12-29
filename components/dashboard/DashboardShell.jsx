"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiArrowLeft } from "react-icons/fi";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";
import UserMenu from "@/components/layout/UserMenu";
import NotificationBell from "@/components/layout/NotificationBell";
import { dashboardNav, profileLink } from "@/lib/dashboard-nav";
import { avatarFallback } from "@/lib/utils";

export default function DashboardShell({ user, children }) {
  const pathname = usePathname();
  const items = [...(dashboardNav[user.role] || []), profileLink];

  // the most specific matching link is active
  const activeHref = items
    .map((item) => item.href)
    .filter((href) => pathname === href || pathname.startsWith(href + "/"))
    .sort((a, b) => b.length - a.length)[0];

  const closeDrawer = () => {
    const toggle = document.getElementById("dashboard-drawer");
    if (toggle) toggle.checked = false;
  };

  return (
    <div className="drawer lg:drawer-open">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-base-300 bg-base-100/90 px-4 backdrop-blur">
          <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-square btn-sm lg:hidden" aria-label="Open sidebar">
            <FiMenu className="text-xl" />
          </label>
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <NotificationBell />
            <UserMenu user={user} />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="dashboard-drawer" className="drawer-overlay" aria-label="Close sidebar" />
        <aside className="flex min-h-full w-72 flex-col border-r border-base-300 bg-base-100">
          <div className="flex h-16 items-center px-5">
            <Logo />
          </div>

          <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl bg-base-200 p-3">
            <img
              src={user.image || avatarFallback + encodeURIComponent(user.name)}
              alt={user.name}
              className="h-10 w-10 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="flex items-center gap-1.5 text-xs capitalize text-base-content/60">
                {user.role}
                {user.isPremium && <span className="rounded bg-accent px-1.5 text-[10px] font-bold text-accent-content">Premium</span>}
              </p>
            </div>
          </div>

          <nav className="flex-1 px-3" aria-label="Dashboard">
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const active = item.href === activeHref;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                        active
                          ? "bg-primary font-semibold text-primary-content"
                          : "text-base-content/75 hover:bg-base-200"
                      }`}
                    >
                      <Icon className="text-lg" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-base-300 p-3">
            <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-base-content/70 hover:bg-base-200">
              <FiArrowLeft /> Back to website
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
