import { LogoMark } from "@/components/layout/Logo";

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-4">
        <LogoMark className="h-12 w-12 animate-pulse" />
        <span className="loading loading-dots loading-md text-primary" />
      </div>
    </div>
  );
}
