import Link from "next/link";

export default function EmptyState({ icon, title, text, actionLabel, actionHref, onAction }) {
  return (
    <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
      {icon && <div className="mb-4 text-4xl text-primary/70">{icon}</div>}
      <h3 className="text-lg font-semibold">{title}</h3>
      {text && <p className="mt-1 max-w-md text-base-content/60">{text}</p>}
      {actionLabel && actionHref && (
        <Link href={actionHref} className="btn btn-primary btn-sm mt-5">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn btn-primary btn-sm mt-5">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
