import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import WhyMPHomes from "@/components/home/WhyMPHomes";
import Process from "@/components/home/Process";
import LocationsTeaser from "@/components/home/LocationsTeaser";
import FaqPreview from "@/components/home/FaqPreview";
import FinalCta from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <WhyMPHomes />
      <Process />
      <LocationsTeaser />
      <FaqPreview />
      <FinalCta />
    </>
  );
}