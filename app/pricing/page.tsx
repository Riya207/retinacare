import { ArrowRight, Check, Mail, Phone, Plus, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAddons, getPricingPackages } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description:
    "Affordable face-down recovery equipment rental bundles and add-ons. Serving Toronto & GTA with reliable medical equipment for your post-surgery needs.",
};

// Fallback data when CMS is empty
const fallbackPackages = [
  {
    _id: "fallback-1",
    name: "1 Week Recovery Bundle",
    priceLabel: "$350/bundle",
    description: "Perfect for short-term healing needs",
    isPopular: false,
    features: [
      "Face-down recovery chair",
      "Adjustable face-down recovery bed",
      "Ergonomic 2-way mirror for TV/tablet viewing",
      "Portable car support and table piece",
      "Cleaned & sanitized cushions and covers",
      "Delivery & setup assistance",
    ],
  },
  {
    _id: "fallback-2",
    name: "10 Days Recovery Bundle",
    priceLabel: "$450/bundle",
    description: "Ideal for most surgeon-recommended recovery periods",
    isPopular: true,
    features: [
      "Face-down recovery chair",
      "Adjustable face-down recovery bed",
      "Ergonomic 2-way mirror for TV/tablet viewing",
      "Portable car support and table piece",
      "Cleaned & sanitized cushions and covers",
      "Delivery & setup assistance",
      "Extended support hours",
    ],
  },
  {
    _id: "fallback-3",
    name: "2 Weeks Recovery Bundle",
    priceLabel: "$500/bundle",
    description: "Best choice for longer face-down requirements",
    isPopular: false,
    features: [
      "Face-down recovery chair",
      "Adjustable face-down recovery bed",
      "Ergonomic 2-way mirror for TV/tablet viewing",
      "Portable car support and table piece",
      "Cleaned & sanitized cushions and covers",
      "Delivery & setup assistance",
      "Extended support hours",
      "Priority pickup scheduling",
    ],
  },
];

const fallbackAddons = [
  {
    _id: "addon-1",
    name: "Adjustable facedown recovery bed",
    description: "Supports various angles for optimal comfort and healing",
    isIncluded: true,
  },
  {
    _id: "addon-2",
    name: "Face-down recovery chair",
    description:
      "Provides comfortable seating with proper support for face-down positioning",
    isIncluded: true,
  },
  {
    _id: "addon-3",
    name: "Portable Car Support and Table Piece",
    description: "Ensures correct positioning even during travel",
    isIncluded: true,
  },
  {
    _id: "addon-4",
    name: "2-Way Adjustable Mirror",
    description: "For entertainment and interaction without lifting your head",
    isIncluded: true,
  },
  {
    _id: "addon-5",
    name: "Sanitized Padding & Face Cushions",
    description: "Fresh, clean cushions for every rental",
    isIncluded: true,
  },
];

export const revalidate = 0; // Always fetch fresh data

export default async function Pricing() {
  const [packagesData, addonsData] = await Promise.all([
    getPricingPackages(),
    getAddons(),
  ]);

  // Use CMS data if available, otherwise use fallback
  const packages = packagesData.length > 0 ? packagesData : fallbackPackages;
  const addons = addonsData.length > 0 ? addonsData : fallbackAddons;
  return (
    <>
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Recovery Equipment Rental Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comfortable. Complete. Simple. Flexible rental packages designed for
            your post-surgery needs, with professional delivery and setup right
            to your home.
          </p>

          {/* Equipment Selection */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 mt-12">
            <div className="w-36 md:w-56 bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src="/8.jpeg"
                  alt="Face-down recovery bed"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-heading text-sm font-semibold text-foreground">
                  Facedown Recovery Bed
                </h3>
              </div>
            </div>

            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            </div>

            <div className="w-36 md:w-56 bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src="/3.jpeg"
                  alt="Face-down recovery chair"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-heading text-sm font-semibold text-foreground">
                  Facedown Recovery Chair
                </h3>
              </div>
            </div>

            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            </div>

            <div className="w-36 md:w-56 bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src="/portable-seated.webp"
                  alt="Portable seated support"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-heading text-sm font-semibold text-foreground">
                  Portable Seated Support
                </h3>
              </div>
            </div>

            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            </div>

            <div className="w-36 md:w-56 bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src="/mirror.png"
                  alt="2-Way adjustable mirror"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-heading text-sm font-semibold text-foreground">
                  2-Way Adjustable Mirror
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-8">
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg._id}
              className={`relative rounded-2xl bg-card border ${
                pkg.isPopular
                  ? "border-primary ring-2 ring-primary/20 scale-105"
                  : "border-border"
              } overflow-hidden`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                  <Star className="w-4 h-4" />
                  Most Popular
                </div>
              )}
              <div className={`p-8 ${pkg.isPopular ? "pt-14" : ""}`}>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {pkg.name}
                </h3>
                {pkg.description && (
                  <p className="text-muted-foreground text-sm mb-6">
                    {pkg.description}
                  </p>
                )}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    {pkg.priceLabel.split("/")[0]}
                  </span>
                  <span className="text-muted-foreground ml-2">
                    / {pkg.priceLabel.split("/")[1] || "bundle"}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-foreground/80">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full"
                  variant={pkg.isPopular ? "default" : "outline"}
                  size="lg"
                >
                  <Link href="/contact">
                    Book Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-muted-foreground mt-8">
          All prices include applicable taxes and scheduled delivery within the
          GTA.
        </p>

        {/* Price Matching Policy */}
        <div className="mt-10 bg-linear-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-6 md:p-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <Check className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-left font-heading text-lg md:text-xl font-bold text-foreground mb-1">
                Price Matching Policy
              </h3>
              <p className="text-muted-foreground">
                If you find a better price from another supplier, let us know
                and we'll match it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-section">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Included in Every Bundle</h2>
            <p className="section-subheading mx-auto">
              We include useful accessories at no extra charge to make recovery
              more comfortable and practical day-to-day.
            </p>
          </div>

          <div className="space-y-4">
            {addons
              .filter((addon) => addon.isIncluded)
              .map((addon) => (
                <div
                  key={addon._id}
                  className="bg-card rounded-xl p-6 border border-border flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {addon.name}
                    </h3>
                    {addon.description && (
                      <p className="text-muted-foreground text-sm">
                        {addon.description}
                      </p>
                    )}
                  </div>
                  <span className="ml-auto text-success font-medium text-sm">
                    Included
                  </span>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/50">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-heading">
                Fast Delivery, Professional Setup
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Your rental comes with scheduled delivery and setup—so you don't
                have to figure out how it works or lift heavy equipment. We'll
                help you get positioned safely and comfortably from day one.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Remote delivery areas may vary. Contact us for details.
              </p>
            </div>
            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="font-heading text-xl font-bold mb-6">
                Reserve Your Equipment
              </h3>
              <p className="text-muted-foreground mb-6">
                Ready to book or want a custom quote? Contact us today.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:4168174112"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-semibold">416-817-4112</span>
                </a>
                <a
                  href="tel:4168271351"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-semibold">416-827-1351</span>
                </a>
                <a
                  href="mailto:info@retinacarerentals.ca"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-semibold">
                    info@retinacarerentals.ca
                  </span>
                </a>
              </div>
              <Button asChild className="w-full mt-6" size="lg">
                <Link href="/contact">Book Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-section">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading">Common Pricing Questions</h2>
          <div className="text-left space-y-6 mt-8">
            {[
              {
                q: "Can I rent just the chair or just the bed?",
                a: "Our most recommended option is the complete bundle for best comfort and support. Single rentals may be available—contact us to request.",
              },
              {
                q: "Do prices include delivery?",
                a: "Yes! All package prices shown include standard delivery within the GTA.",
              },
              {
                q: "What if my doctor recommends a different duration?",
                a: "We can customize rental lengths—just reach out with your requirements.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <h3 className="font-semibold text-foreground mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/faq">View All FAQs</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
