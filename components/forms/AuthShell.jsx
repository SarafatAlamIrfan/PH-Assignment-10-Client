import { LogoMark } from "@/components/layout/Logo";

// two column layout for login and register
export default function AuthShell({ title, text, children, aside }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_440px] lg:items-center lg:py-20">
      <div className="hidden lg:block">
        <LogoMark className="h-12 w-12" />
        <p className="mt-8 max-w-md font-display text-4xl font-bold leading-tight">{aside.title}</p>
        <p className="mt-4 max-w-md text-lg text-base-content/70">{aside.text}</p>
      </div>
      <div className="rounded-[1.5rem] border border-base-300 bg-base-100 p-6 sm:p-8">
        <h1 className="font-display text-3xl font-bold">{title}</h1>
        <p className="mt-1 text-base-content/60">{text}</p>
        <div className="mt-7">{children}</div>
      </div>
    </div>
  );
}
