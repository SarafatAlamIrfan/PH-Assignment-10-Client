import { headers } from "next/headers";
import { auth, connectDB } from "./auth";

// logged in user on the server (null when logged out)
export async function getCurrentUser() {
  const requestHeaders = await headers();
  await connectDB();
  const session = await auth.api.getSession({ headers: requestHeaders });
  return session?.user || null;
}
