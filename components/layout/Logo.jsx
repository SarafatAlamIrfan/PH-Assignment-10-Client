import Link from "next/link";

// StartupForge mark: three blocks stacking into a team, with a spark
export function LogoMark({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" className="fill-primary" />
      <rect x="9" y="22" width="7" height="9" rx="2" fill="white" />
      <rect x="18" y="16" width="7" height="15" rx="2" fill="white" opacity="0.85" />
      <rect x="27" y="10" width="5" height="21" rx="2" fill="white" opacity="0.65" />
      <circle cx="12.5" cy="13" r="3" className="fill-accent" />
    </svg>
  );
}

export default function Logo({ className = "" }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`} aria-label="StartupForge home">
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight">StartupForge</span>
    </Link>
  );
}
