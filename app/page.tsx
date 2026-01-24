import { Metadata } from "next";
import CTASection from "@/components/home/CTASection";
import EquipmentSection from "@/components/home/EquipmentSection";
import HeroSection from "@/components/home/HeroSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhoIsThisFor from "@/components/home/WhoIsThisFor";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: "Home | Retina Care Rentals",
  description:
    "Expert face-down recovery equipment rentals for retina surgery patients in Toronto & GTA. Choose from chairs, beds, and bundles for your comfort.",
};

export default function Home() {
  return (
    <div>
      <HeroSection />
      <EquipmentSection />
      <WhyChooseUs />
      <WhoIsThisFor />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
