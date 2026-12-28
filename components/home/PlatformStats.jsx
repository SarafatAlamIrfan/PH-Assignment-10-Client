import { serverFetch } from "@/lib/server-api";

// startup statistics written as a sentence, numbers come from the database
export default async function PlatformStats() {
  const stats = (await serverFetch("/stats/public")) || {
    startups: 0,
    opportunities: 0,
    collaborators: 0,
    matches: 0,
  };

  const Num = ({ children }) => (
    <span className="rounded-lg bg-primary px-2 py-0.5 text-primary-content">{children}</span>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <p className="text-sm font-semibold text-primary">Startup statistics</p>
      <p className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-[1.5] sm:text-4xl sm:leading-[1.5]">
        Right now <Num>{stats.startups}</Num> startups are hiring for <Num>{stats.opportunities}</Num>{" "}
        roles. <Num>{stats.collaborators}</Num> collaborators have joined, and{" "}
        <Num>{stats.matches}</Num> of them already found a team.
      </p>
    </section>
  );
}
