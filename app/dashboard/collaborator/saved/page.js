"use client";

import { FiBookmark } from "react-icons/fi";
import useApi from "@/lib/useApi";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import StartupCard from "@/components/cards/StartupCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function SavedStartupsPage() {
  const { data, loading } = useApi("/bookmarks");

  return (
    <div>
      <DashboardHeader title="Saved startups" text="Startups you bookmarked to come back to." />
      {loading ? (
        <Loader />
      ) : data.length === 0 ? (
        <EmptyState icon={<FiBookmark />} title="Nothing saved yet" text="Use the Save startup button on any startup page." actionLabel="Browse startups" actionHref="/startups" />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((startup) => (
            <StartupCard key={startup._id} startup={startup} />
          ))}
        </div>
      )}
    </div>
  );
}
