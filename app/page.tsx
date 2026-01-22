import CTASection from "@/components/home/CTASection";
import EquipmentSection from "@/components/home/EquipmentSection";
import HeroSection from "@/components/home/HeroSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhoIsThisFor from "@/components/home/WhoIsThisFor";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <WhyChooseUs />
      <EquipmentSection />
      <WhoIsThisFor />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
