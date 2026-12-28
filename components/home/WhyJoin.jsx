import Link from "next/link";
import { FiCheck } from "react-icons/fi";

const groups = [
  {
    title: "For founders",
    text: "You have the idea. Find the first people who will build it with you.",
    points: [
      "Create a startup profile reviewed by our team",
      "Post roles with the skills, work type and deadline you need",
      "Compare applicants with their portfolio and motivation",
      "Accept or reject in one click, applicants are notified right away",
    ],
    cta: { label: "Start as a founder", href: "/register?role=founder" },
    dark: true,
  },
  {
    title: "For collaborators",
    text: "Join a team early, when your work shapes the product.",
    points: [
      "Browse startups by industry and roles by skill",
      "See how well your skills match before you apply",
      "Save startups you like and come back later",
      "Track every application from pending to accepted",
    ],
    cta: { label: "Start as a collaborator", href: "/register?role=collaborator" },
  },
];

export default function WhyJoin() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Why join StartupForge</h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.title}
            className={`flex flex-col rounded-[1.5rem] p-8 sm:p-10 ${
              group.dark
                ? "bg-secondary text-secondary-content"
                : "border border-base-300 bg-base-100"
            }`}
          >
            <h3 className="font-display text-2xl font-bold">{group.title}</h3>
            <p className={`mt-2 ${group.dark ? "opacity-75" : "text-base-content/70"}`}>{group.text}</p>
            <ul className="mt-6 space-y-3">
              {group.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <FiCheck className="mt-1 shrink-0 text-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href={group.cta.href}
              className={`btn mt-8 self-start ${group.dark ? "btn-accent" : "btn-primary"}`}
            >
              {group.cta.label}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
