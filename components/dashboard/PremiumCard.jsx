import Link from "next/link";
import { FiStar } from "react-icons/fi";

export default function PremiumCard({ text }) {
  return (
    <div className="flex flex-col gap-4 rounded-box bg-secondary p-6 text-secondary-content sm:flex-row sm:items-center">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-xl text-accent-content">
        <FiStar />
      </span>
      <div className="flex-1">
        <p className="font-display text-lg font-bold">You have used your 3 free opportunities</p>
        <p className="text-sm opacity-75">{text || "Upgrade to Premium Founder to post as many roles as you need."}</p>
      </div>
      <Link href="/dashboard/founder/premium" className="btn btn-accent">
        Upgrade to Premium
      </Link>
    </div>
  );
}
