export function Spinner({ className = "" }) {
  return <span className={`loading loading-spinner text-primary ${className}`} aria-label="Loading" />;
}

// full area loader used while data is fetching
export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24" role="status">
      <Spinner className="loading-lg" />
      <p className="text-sm text-base-content/60">{label}</p>
    </div>
  );
}
