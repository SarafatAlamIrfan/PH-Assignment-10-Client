"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiCalendar, FiMail, FiShield } from "react-icons/fi";
import { updateUser, useSession } from "@/lib/auth-client";
import { avatarFallback, formatDate, skillList } from "@/lib/utils";
import Loader from "@/components/ui/Loader";
import ImageUpload from "@/components/ui/ImageUpload";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending, refetch } = useSession();
  const user = session?.user;
  const [form, setForm] = useState({ name: "", image: "", skills: "", bio: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || "", image: user.image || "", skills: user.skills || "", bio: user.bio || "" });
    }
  }, [user]);

  if (isPending || !user) return <Loader />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    setSaving(true);
    const { error } = await updateUser({
      name: form.name.trim(),
      image: form.image,
      skills: skillList(form.skills).join(", "),
      bio: form.bio.trim(),
    });
    setSaving(false);
    if (error) {
      toast.error(error.message || "Could not save your profile");
      return;
    }
    toast.success("Profile saved");
    refetch();
    router.refresh();
  };

  const skills = skillList(form.skills);

  return (
    <div>
      <DashboardHeader title="Profile" text="This is how founders and collaborators see you." />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-box border border-base-300 bg-base-100 p-6 text-center">
          <img
            src={form.image || avatarFallback + encodeURIComponent(form.name || user.name)}
            alt={user.name}
            className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-primary/15"
            referrerPolicy="no-referrer"
          />
          <h2 className="mt-4 font-display text-xl font-bold">{form.name || user.name}</h2>
          <p className="mt-1 flex items-center justify-center gap-2 text-sm capitalize text-base-content/60">
            {user.role}
            {user.isPremium && <span className="rounded bg-accent px-1.5 text-xs font-bold text-accent-content">Premium</span>}
          </p>
          {form.bio && <p className="mt-4 text-sm text-base-content/75">{form.bio}</p>}
          {skills.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{skill}</span>
              ))}
            </div>
          )}
          <ul className="mt-6 space-y-2 border-t border-base-300 pt-5 text-left text-sm">
            <li className="flex items-center gap-2 text-base-content/70"><FiMail /> {user.email}</li>
            <li className="flex items-center gap-2 text-base-content/70"><FiShield /> <span className="capitalize">{user.role} account</span></li>
            <li className="flex items-center gap-2 text-base-content/70"><FiCalendar /> Joined {formatDate(user.createdAt)}</li>
          </ul>
        </aside>

        <form onSubmit={handleSubmit} className="grid h-fit gap-5 rounded-box border border-base-300 bg-base-100 p-6">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Name</span>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input input-bordered w-full" required />
          </label>
          <ImageUpload label="Profile photo" value={form.image} onChange={(image) => setForm({ ...form, image })} />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Skills</span>
            <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="input input-bordered w-full" placeholder="Separate with commas: React, Figma, Copywriting" />
            <span className="mt-1 block text-xs text-base-content/50">Used to calculate your skill match on every opportunity.</span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Bio</span>
            <textarea rows={4} maxLength={300} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="textarea textarea-bordered w-full" placeholder="A few lines about what you build and what you are looking for" />
            <span className="mt-1 block text-right text-xs text-base-content/50">{form.bio.length}/300</span>
          </label>
          <div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving && <span className="loading loading-spinner loading-xs" />}
              Save profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
