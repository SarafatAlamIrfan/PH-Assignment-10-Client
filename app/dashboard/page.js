import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// send each role to its own dashboard
export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/dashboard");
  redirect(`/dashboard/${user.role || "collaborator"}`);
}
