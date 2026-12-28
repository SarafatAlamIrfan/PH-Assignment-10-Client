import Hero from "@/components/home/Hero";
import FeaturedStartups from "@/components/home/FeaturedStartups";
import FeaturedOpportunities from "@/components/home/FeaturedOpportunities";
import PlatformStats from "@/components/home/PlatformStats";
import WhyJoin from "@/components/home/WhyJoin";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedStartups />
      <FeaturedOpportunities />
      <PlatformStats />
      <WhyJoin />
    </>
  );
}
