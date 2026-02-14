import { ArrowRight, Check, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const equipment = [
  {
    title: "Face-Down Recovery Chairs",
    description:
      "Ergonomically designed to support correct posture during daytime recovery.",
    features: [
      "Eat comfortably",
      "Watch TV using built-in mirror systems",
      "Read or use your phone",
      "Reduce neck, shoulder, and back strain",
    ],
    image: "/3.jpeg",
    highlight: false,
  },
  {
    title: "Face-Down Recovery Beds",
    description:
      "Specially engineered beds that allow safe face-down sleeping.",
    features: [
      "Safe face-down sleeping",
      "Proper spinal alignment",
      "Reduced pressure on neck and eyes",
      "Better rest during extended recovery",
    ],
    image: "/6.jpeg",
    highlight: false,
  },
  {
    title: "Portable Seated Support",
    description:
      "Compact and lightweight support for maintaining face-down positioning on the go.",
    features: [
      "Lightweight and portable design",
      "Use at home, in the car, or travelling",
      "Adjustable height and angle",
      "Folds flat for easy storage",
    ],
    image: "/4.jpeg",
    highlight: false,
  },
  {
    title: "Complete Recovery Bundles",
    description:
      "Our most popular option. Everything you need for stress-free recovery.",
    features: [
      "Face-down recovery chair",
      "Face-down recovery bed",
      "Adjustable mirror system",
      "Portable seated support",
    ],
    image: "/facedown-bundle.png",
    highlight: true,
  },
];

export default function EquipmentSection() {
  return (
    <section className="bg-secondary/40 py-20">
      <div className="container-section">
        <div className="text-center mb-14">
          <h2 className="section-heading">Our Recovery Equipment</h2>
          <p className="section-subheading mx-auto max-w-2xl">
            Professional-grade equipment designed to make recovery safer,
            easier, and more comfortable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {equipment.map((item) => (
            <div
              key={item.title}
              className={`group relative rounded-2xl bg-card border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                item.highlight
                  ? "border-primary shadow-primary/10"
                  : "border-border"
              }`}
            >
              {/* Most Popular Badge */}
              {item.highlight && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-primary/80 px-4 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>

                <p className="text-muted-foreground mb-4">{item.description}</p>

                <ul className="space-y-2 mb-6">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Buttons */}
                <div className="mt-auto space-y-3">
                  <Button
                    asChild
                    variant={item.highlight ? "default" : "outline"}
                    className="w-full"
                  >
                    <Link href="/pricing">
                      View Pricing
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Recommended by retina specialists worldwide for post-surgical
            recovery.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Reserve Your Equipment
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
