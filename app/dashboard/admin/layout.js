import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// only admins can open these pages
export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/dashboard/admin");
  if (user.role !== "admin") redirect("/dashboard");
  return children;
}
