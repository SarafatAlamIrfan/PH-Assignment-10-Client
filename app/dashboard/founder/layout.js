import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// only founders can open these pages
export default async function FounderLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/dashboard/founder");
  if (user.role !== "founder") redirect("/dashboard");
  return children;
}
