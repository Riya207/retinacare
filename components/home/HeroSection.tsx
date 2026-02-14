"use client";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const features = [
  "Medical-grade recovery equipment",
  "Same-day or next-day delivery",
  "Professional setup included",
  "24/7 customer support",
];

const equipmentImages = [
  {
    src: "/2.jpeg",
    title: "Face-Down Recovery Chair",
    description: "Ergonomic design for daytime recovery",
  },
  {
    src: "/5.jpeg",
    title: "Face-Down Recovery Bed",
    description: "Comfortable sleeping during recovery",
  },
  {
    src: "/facedown-bundle.png",
    title: "Complete Recovery Bundle",
    description: "Everything you need for healing",
  },
];

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    // Auto-play
    const autoplay = setInterval(() => {
      if (emblaApi) emblaApi.scrollNext();
    }, 4000);

    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(autoplay);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Premium Face-Down Recovery Equipment for{" "}
              <span className="text-primary">Retina Surgery</span> Patients
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
              Comfort. Care. Correct Healing. Professional-grade equipment
              designed to support patients recovering from vitrectomy, macular
              hole, and retinal detachment surgeries.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-foreground/80"
                >
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
              <Button asChild size="lg" className="text-base px-8 h-12">
                <Link href="/contact">
                  Book Equipment Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                <Link
                  href="tel:4168174112"
                  className="group flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-foreground/70 group-hover:text-primary transition-colors" />
                  <span className="font-bold tabular-nums">416-817-4112</span>
                </Link>
                <Link
                  href="tel:4168271351"
                  className="group flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-foreground/70 group-hover:text-primary transition-colors" />
                  <span className="font-bold tabular-nums">416-827-1351</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Equipment Carousel */}
          <div className="relative animate-slide-in-right">
            <div className="relative rounded-2xl overflow-hidden shadow-card bg-card border border-border">
              {/* Carousel */}
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {equipmentImages.map((item, index) => (
                    <div key={index} className="flex-[0_0_100%] min-w-0">
                      <div className="relative aspect-4/3">
                        <Image
                          height={1000}
                          width={1000}
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-card">
                          <h3 className="text-xl font-bold mb-1">
                            {item.title}
                          </h3>
                          <p className="text-card/80 text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={scrollPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
                {equipmentImages.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === selectedIndex
                        ? "bg-primary w-6"
                        : "bg-card/50 hover:bg-card/80"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
