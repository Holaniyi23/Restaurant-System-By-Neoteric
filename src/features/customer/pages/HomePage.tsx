import { HeroSection } from "../components/HeroSection";
import { StorySection } from "../components/StorySection";
import { SignatureDishes } from "../components/SignatureDishes";
import { MenuPreview } from "../components/MenuPreview";
import { DiningExperience } from "../components/DiningExperience";
import { ReservationsSection } from "../components/ReservationsSection";
import { GallerySection } from "../components/GallerySection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { LocationSection } from "../components/LocationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <SignatureDishes />
      <MenuPreview />
      <DiningExperience />
      <ReservationsSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
    </>
  );
}