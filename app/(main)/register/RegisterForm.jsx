"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck, FiEye, FiEyeOff, FiX } from "react-icons/fi";
import { signUp } from "@/lib/auth-client";
import { getToken } from "@/lib/api";
import GoogleButton from "@/components/forms/GoogleButton";
import ImageUpload from "@/components/ui/ImageUpload";

const roles = [
  { value: "founder", title: "Founder", text: "I have a startup and need a team" },
  { value: "collaborator", title: "Collaborator", text: "I want to join a startup team" },
];

const passwordRules = [
  { test: (p) => p.length >= 6, label: "At least 6 characters" },
  { test: (p) => /[A-Z]/.test(p), label: "One uppercase letter" },
  { test: (p) => /[a-z]/.test(p), label: "One lowercase letter" },
];

export default function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [role, setRole] = useState(params.get("role") === "founder" ? "founder" : "collaborator");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();

    const failed = passwordRules.find((rule) => !rule.test(password));
    if (failed) {
      setError(`Password needs: ${failed.label.toLowerCase()}`);
      return;
    }
    if (!image) {
      setError("Please add a profile photo");
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({ name, email, password, image, role });
    if (error) {
      setError(error.message || "Could not create your account");
      setLoading(false);
      return;
    }

    await getToken();
    toast.success("Account created, welcome to StartupForge");
    router.push(role === "founder" ? "/dashboard/founder/startup" : "/dashboard");
    router.refresh();
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">I am joining as</legend>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((item) => (
              <label
                key={item.value}
                className={`cursor-pointer rounded-xl border-2 p-3 transition ${
                  role === item.value ? "border-primary bg-primary/5" : "border-base-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={item.value}
                  checked={role === item.value}
                  onChange={() => setRole(item.value)}
                  className="sr-only"
                />
                <span className="block font-semibold">{item.title}</span>
                <span className="block text-xs text-base-content/60">{item.text}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Full name</span>
          <input name="name" required className="input input-bordered w-full" placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input name="email" type="email" required className="input input-bordered w-full" placeholder="you@example.com" autoComplete="email" />
        </label>

        <ImageUpload label="Profile photo" value={image} onChange={setImage} />

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Password</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full pr-11"
              placeholder="Create a password"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          <ul className="mt-2 grid gap-1 text-xs">
            {passwordRules.map((rule) => {
              const ok = rule.test(password);
              return (
                <li key={rule.label} className={`flex items-center gap-1.5 ${ok ? "text-success" : "text-base-content/60"}`}>
                  {ok ? <FiCheck /> : <FiX />} {rule.label}
                </li>
              );
            })}
          </ul>
        </label>

        {error && <p className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error" role="alert">{error}</p>}

        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-xs" />}
          Create account
        </button>
      </form>

      <div className="divider text-sm text-base-content/50">or</div>
      <GoogleButton role={role} callbackURL="/dashboard" label={`Sign up with Google as ${role}`} />

      <p className="mt-6 text-center text-sm text-base-content/70">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
