import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// only collaborators can open these pages
export default async function CollaboratorLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?redirect=/dashboard/collaborator");
  if (user.role !== "collaborator") redirect("/dashboard");
  return children;
}
