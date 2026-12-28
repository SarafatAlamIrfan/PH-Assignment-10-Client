import Hero from "@/components/home/Hero";
import FeaturedStartups from "@/components/home/FeaturedStartups";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedStartups />
    </>
  );
}
