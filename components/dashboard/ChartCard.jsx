export default function ChartCard({ title, text, children, className = "" }) {
  return (
    <div className={`rounded-box border border-base-300 bg-base-100 p-5 ${className}`}>
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {text && <p className="text-sm text-base-content/60">{text}</p>}
      <div className="mt-4 h-72">{children}</div>
    </div>
  );
}
