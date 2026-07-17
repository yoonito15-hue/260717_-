import Hero from "@/components/Hero";
import SelfDiagnosis from "@/components/SelfDiagnosis";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import ProcessTimeline from "@/components/ProcessTimeline";
import StatsCounter from "@/components/StatsCounter";
import FinalChoiceCta from "@/components/FinalChoiceCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelfDiagnosis />
      <TestimonialCarousel />
      <ProcessTimeline />
      <StatsCounter />
      <FinalChoiceCta />
    </main>
  );
}
