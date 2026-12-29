import { Suspense } from "react";
import AuthShell from "@/components/forms/AuthShell";
import Loader from "@/components/ui/Loader";
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      text="Join as a founder or as a collaborator."
      aside={{
        title: "Great startups start with the right first five people.",
        text: "Founders post roles and review applicants. Collaborators find a team, apply with their portfolio and track every reply.",
      }}
    >
      <Suspense fallback={<Loader />}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
