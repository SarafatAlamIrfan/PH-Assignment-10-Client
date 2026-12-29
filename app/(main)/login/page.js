import { Suspense } from "react";
import AuthShell from "@/components/forms/AuthShell";
import Loader from "@/components/ui/Loader";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Log in"
      text="Pick up where you left off."
      aside={{
        title: "Your team is one application away.",
        text: "Check new applicants, reply to founders and keep track of every role you have applied to.",
      }}
    >
      <Suspense fallback={<Loader />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
