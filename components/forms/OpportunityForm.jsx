"use client";

import { useState } from "react";
import { COMMITMENT_LEVELS, WORK_TYPES } from "@/lib/constants";

const empty = {
  role_title: "",
  required_skills: "",
  work_type: "",
  commitment_level: "",
  deadline: "",
  description: "",
  compensation: "",
};

// tomorrow in yyyy-mm-dd for the date input
function minDate() {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}

export default function OpportunityForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    ...empty,
    ...initial,
    required_skills: Array.isArray(initial?.required_skills) ? initial.required_skills.join(", ") : initial?.required_skills || "",
    deadline: initial?.deadline ? new Date(initial.deadline).toISOString().slice(0, 10) : "",
  });
  const [saving, setSaving] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
  };

  const skills = form.required_skills.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Role title</span>
        <input required value={form.role_title} onChange={set("role_title")} className="input input-bordered w-full" placeholder="e.g. Full-stack developer" />
      </label>

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">Required skills</span>
        <input required value={form.required_skills} onChange={set("required_skills")} className="input input-bordered w-full" placeholder="Separate with commas: React, Node.js, MongoDB" />
        {skills.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{skill}</span>
            ))}
          </div>
        )}
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Work type</span>
        <select required value={form.work_type} onChange={set("work_type")} className="select select-bordered w-full">
          <option value="" disabled>Choose work type</option>
          {WORK_TYPES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Commitment level</span>
        <select required value={form.commitment_level} onChange={set("commitment_level")} className="select select-bordered w-full">
          <option value="" disabled>Choose commitment</option>
          {COMMITMENT_LEVELS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Application deadline</span>
        <input type="date" required min={minDate()} value={form.deadline} onChange={set("deadline")} className="input input-bordered w-full" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Compensation <span className="text-base-content/50">(optional)</span></span>
        <input value={form.compensation} onChange={set("compensation")} className="input input-bordered w-full" placeholder="e.g. 0.5% equity + stipend" />
      </label>

      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium">About the role <span className="text-base-content/50">(optional)</span></span>
        <textarea rows={4} value={form.description} onChange={set("description")} className="textarea textarea-bordered w-full" placeholder="What will this person work on in the first three months?" />
      </label>

      <div className="flex gap-2 sm:col-span-2">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving && <span className="loading loading-spinner loading-xs" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
