"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";

export default function BookmarkButton({ startupId }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    api("/bookmarks/ids")
      .then((ids) => setSaved(ids.includes(startupId)))
      .catch(() => {});
  }, [session?.user, startupId]);

  const toggle = async () => {
    if (!session?.user) {
      toast.error("Log in to save startups");
      router.push(`/login?redirect=/startups/${startupId}`);
      return;
    }
    setBusy(true);
    try {
      const data = await api("/bookmarks/toggle", { method: "POST", body: { startup_id: startupId } });
      setSaved(data.saved);
      toast.success(data.saved ? "Saved to your bookmarks" : "Removed from bookmarks");
    } catch (error) {
      toast.error(error.message);
    }
    setBusy(false);
  };

  return (
    <button onClick={toggle} disabled={busy} className="btn btn-outline" aria-pressed={saved}>
      {saved ? <FaBookmark className="text-primary" /> : <FaRegBookmark />}
      {saved ? "Saved" : "Save startup"}
    </button>
  );
}
