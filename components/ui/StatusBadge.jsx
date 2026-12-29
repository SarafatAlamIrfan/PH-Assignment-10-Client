const styles = {
  pending: "bg-warning/15 text-warning border-warning/30",
  accepted: "bg-success/15 text-success border-success/30",
  approved: "bg-success/15 text-success border-success/30",
  rejected: "bg-error/10 text-error border-error/30",
  paid: "bg-success/15 text-success border-success/30",
  blocked: "bg-error/10 text-error border-error/30",
  active: "bg-success/15 text-success border-success/30",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
        styles[status] || "bg-base-200 border-base-300"
      }`}
    >
      {status}
    </span>
  );
}
