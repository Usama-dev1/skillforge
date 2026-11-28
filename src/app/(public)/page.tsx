import { HeroSection } from "@/features/landing/components/HeroSection";
import { TestimonialsSection } from "@/features/landing/components/TestimonialsSection";
import { CourseTrackList } from "@/features/landing/components/CourseTrackList";
import { FaqSection } from "@/features/landing/components/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TestimonialsSection />
      <CourseTrackList />
      <FaqSection />
    </>
  );
}
