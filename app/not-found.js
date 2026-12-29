import Link from "next/link";

export const metadata = { title: "Page not found" };

// illustration: an empty team board with a missing seat
function MissingSeat() {
  return (
    <svg viewBox="0 0 240 160" className="mx-auto w-64" aria-hidden="true">
      <rect x="20" y="20" width="200" height="120" rx="18" className="fill-base-100 stroke-base-300" strokeWidth="2" />
      <circle cx="62" cy="62" r="16" className="fill-primary" />
      <circle cx="120" cy="62" r="16" className="fill-success" />
      <circle cx="178" cy="62" r="16" fill="none" className="stroke-primary" strokeWidth="2.5" strokeDasharray="5 5" />
      <text x="178" y="68" textAnchor="middle" className="fill-primary" fontSize="16" fontWeight="700">?</text>
      <rect x="44" y="98" width="36" height="8" rx="4" className="fill-base-300" />
      <rect x="102" y="98" width="36" height="8" rx="4" className="fill-base-300" />
      <rect x="160" y="98" width="36" height="8" rx="4" className="fill-accent" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-base-200 px-4 py-20">
      <div className="max-w-lg text-center">
        <MissingSeat />
        <p className="mt-6 font-display text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold">This page is not on the team</h1>
        <p className="mt-3 text-base-content/70">
          The link may be broken, or the startup or role was removed. Head back home and keep exploring.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/opportunities" className="btn btn-ghost">Browse opportunities</Link>
        </div>
      </div>
    </main>
  );
}
