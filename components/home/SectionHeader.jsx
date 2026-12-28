import Link from "next/link";

export default function SectionHeader({ title, text, linkLabel, linkHref }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
        {text && <p className="mt-2 text-base-content/70">{text}</p>}
      </div>
      {linkHref && (
        <Link href={linkHref} className="btn btn-ghost btn-sm shrink-0 self-start sm:self-auto">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
