import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = { title: "Dashboard" };

export default async function DashboardLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/dashboard");

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    role: user.role || "collaborator",
    isPremium: !!user.isPremium,
  };

  return <DashboardShell user={safeUser}>{children}</DashboardShell>;
}
