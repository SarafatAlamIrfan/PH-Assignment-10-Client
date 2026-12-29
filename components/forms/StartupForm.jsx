"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "@/components/ui/ImageUpload";
import { FUNDING_STAGES, INDUSTRIES } from "@/lib/constants";

const empty = {
  startup_name: "",
  logo: "",
  industry: "",
  description: "",
  funding_stage: "",
  team_size_needed: 3,
  location: "",
  website: "",
};

export default function StartupForm({ initial, founderEmail, submitLabel, onSubmit }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.logo) {
      toast.error("Please upload a logo");
      return;
    }
    if (form.description.trim().length < 40) {
      toast.error("Describe your startup in at least 40 characters");
      return;
    }
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <ImageUpload label="Logo" value={form.logo} onChange={(logo) => setForm({ ...form, logo })} allowUrl={false} shape="square" />
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Startup name</span>
        <input required value={form.startup_name} onChange={set("startup_name")} className="input input-bordered w-full" placeholder="e.g. Kotha Health" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Founder email</span>
        <input value={founderEmail} readOnly className="input input-bordered w-full bg-base-200" />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Industry</span>
        <select required value={form.industry} onChange={set("industry")} className="select select-bordered w-full">
          <option value="" disabled>Choose an industry</option>
          {INDUSTRIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Funding stage</span>
        <select required value={form.funding_stage} onChange={set("funding_stage")} className="select select-bordered w-full">
          <option value="" disabled>Choose a stage</option>
          {FUNDING_STAGES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Team size needed</span>
        <input type="number" min="1" max="50" required value={form.team_size_needed} onChange={set("team_size_needed")} className="input input-bordered w-full" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Location <span className="text-base-content/50">(optional)</span></span>
        <input value={form.location} onChange={set("location")} className="input input-bordered w-full" placeholder="e.g. Dhaka or Remote" />
      </label>

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Website <span className="text-base-content/50">(optional)</span></span>
        <input type="url" value={form.website} onChange={set("website")} className="input input-bordered w-full" placeholder="https://" />
      </label>

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Description</span>
        <textarea required rows={5} value={form.description} onChange={set("description")} className="textarea textarea-bordered w-full" placeholder="What problem are you solving, for whom, and what have you built so far?" />
      </label>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving && <span className="loading loading-spinner loading-xs" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
