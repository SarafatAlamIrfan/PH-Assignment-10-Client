"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import NotificationBell from "./NotificationBell";

const links = [
  { name: "Home", href: "/" },
  { name: "Browse Startups", href: "/startups" },
  { name: "Browse Opportunities", href: "/opportunities" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const navItems = links.map((link) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className={isActive(link.href) ? "font-semibold text-primary" : "text-base-content/80"}
      >
        {link.name}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav className="navbar mx-auto max-w-7xl px-4">
        <div className="navbar-start gap-1">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm btn-square" aria-label="Open menu">
              <FiMenu className="text-xl" />
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-50 mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
            >
              {navItems}
              {user && (
                <>
                  <li>
                    <Link href="/dashboard">Dashboard</Link>
                  </li>
                  <li>
                    <Link href="/dashboard/profile">Profile</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
          <Logo />
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 text-[15px]">{navItems}</ul>
        </div>

        <div className="navbar-end gap-2">
          <ThemeToggle />
          {isPending ? (
            <span className="loading loading-spinner loading-sm text-primary" />
          ) : user ? (
            <>
              <NotificationBell />
              <Link href="/dashboard" className="btn btn-sm btn-ghost hidden md:inline-flex">
                Dashboard
              </Link>
              <UserMenu user={user} />
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-sm btn-ghost">
                Login
              </Link>
              <Link href="/register" className="btn btn-sm btn-primary hidden sm:inline-flex">
                Join now
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
