"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";

// role is only used when a new account is created with Google
export default function GoogleButton({ callbackURL = "/", role, label = "Continue with Google" }) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    if (role) {
      document.cookie = `sf_role=${role}; path=/; max-age=600; samesite=lax`;
    }
    const { error } = await signIn.social({ provider: "google", callbackURL });
    if (error) {
      toast.error(error.message || "Google login failed");
      setLoading(false);
    }
  };

  return (
    <button type="button" onClick={handleClick} disabled={loading} className="btn btn-outline w-full">
      {loading ? <span className="loading loading-spinner loading-xs" /> : <FcGoogle className="text-xl" />}
      {label}
    </button>
  );
}
