export default function StatCard({ label, value, icon, hint, tone = "primary" }) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/15 text-success",
    accent: "bg-accent/20 text-warning",
    error: "bg-error/10 text-error",
  };
  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-base-content/65">{label}</p>
        <span className={`grid h-9 w-9 place-items-center rounded-lg text-lg ${tones[tone]}`}>{icon}</span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-base-content/55">{hint}</p>}
    </div>
  );
}
