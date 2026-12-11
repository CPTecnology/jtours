import Hero from "../components/home/Hero";
import DestinationsSection from "../components/home/DestinationsSection";
import ExperienceCategories from "../components/home/ExperienceCategories";
import ExperiencesSection from "../components/home/ExperiencesSection";
import FinalCTA from "../components/home/FinalCTA";
import GallerySection from "../components/home/GallerySection";
import StorySection from "../components/home/StorySection";
import TrustSection from "../components/home/TrustSection";
import TurtleSection from "../components/home/TurtleSection";
import AccommodationPartner from "../components/AccommodationPartner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="px-6 py-24 md:px-25">
        <ExperienceCategories />
        <ExperiencesSection />
      </section>

      <StorySection />
        <TurtleSection />
<AccommodationPartner />
        <DestinationsSection />
        <TrustSection />
        <GallerySection />
      <FinalCTA />
    </>
  );
}
