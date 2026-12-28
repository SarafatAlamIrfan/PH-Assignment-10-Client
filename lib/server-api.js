// Fetch public data from the Express server inside server components
export async function serverFetch(path) {
  try {
    const res = await fetch(`${process.env.SERVER_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    return null;
  }
}
