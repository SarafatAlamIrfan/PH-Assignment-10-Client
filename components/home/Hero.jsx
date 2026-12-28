import Link from "next/link";
import TeamBoard from "./TeamBoard";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-base-100">
      <div className="blueprint-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div>
          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
            Find the people who&apos;ll build it with you.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-base-content/70">
            StartupForge connects founders with developers, designers and marketers who want in
            early. Post your idea, open the roles you need, and review applications in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/opportunities" className="btn btn-primary btn-lg">
              Browse opportunities
            </Link>
            <Link href="/register" className="btn btn-outline btn-lg">
              Post your startup
            </Link>
          </div>
        </div>
        <TeamBoard />
      </div>
    </section>
  );
}
