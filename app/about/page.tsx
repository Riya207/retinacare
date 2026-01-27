import {
  ArrowRight,
  CheckCircle,
  Heart,
  Shield,
  Truck,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Retina Care Rentals",
  description:
    "Learn about Retina Care Rentals - providing high-quality retina recovery equipment for safe, comfortable healing after retinal and vitrectomy surgeries in the GTA.",
};

const values = [
  {
    icon: Heart,
    title: "Patient Comfort",
    description:
      "Your recovery comfort is our primary focus. Every decision we make prioritizes making your healing journey easier.",
  },
  {
    icon: Shield,
    title: "Safe & Clean Equipment",
    description:
      "All equipment is thoroughly cleaned and sanitized after every use, meeting professional medical standards.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Time matters after surgery. We provide prompt delivery across the GTA with professional setup.",
  },
  {
    icon: Users,
    title: "Compassionate Support",
    description:
      "We support patients, caregivers, and clinics with patience, clarity, and genuine care throughout the process.",
  },
];

const whoWeServe = [
  "Patients recovering from retina or vitrectomy surgery",
  "Family members and caregivers",
  "Eye clinics and hospitals",
  "Optometrists and ophthalmologists",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Retina Care Rentals
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We specialize in providing high-quality retina recovery equipment
              designed to support safe, comfortable, and effective healing after
              retinal and vitrectomy surgeries.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container-section">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-heading">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We understand that recovery is not just physical—it's emotional,
              stressful, and time-sensitive. Our goal is to remove complexity
              and deliver peace of mind during one of the most critical phases
              of healing.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Based in Woodbridge, Ontario, we proudly serve patients,
              caregivers, clinics, and eye care professionals across the Greater
              Toronto Area and surrounding regions.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Us Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
          <div className="relative aspect-4/3">
            <Image
              src="https://images.unsplash.com/photo-1761839258044-e59f324b5a7f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Medical care team"
              fill
              className="rounded-2xl shadow-card object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="bg-secondary/50">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="section-heading">Who We Are</h2>
            <p className="text-lg text-muted-foreground">
              Retina Care Rentals was founded to solve a real problem faced by
              retina surgery patients: maintaining proper face-down positioning
              without discomfort, confusion, or delays.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="font-heading text-2xl font-bold mb-6">
                What We Do
              </h3>
              <ul className="space-y-4">
                {[
                  "Face-down recovery chairs",
                  "Face-down recovery beds",
                  "Full recovery bundles with mirror systems",
                  "Home delivery and professional setup",
                  "Flexible rental durations based on medical needs",
                  "Ongoing customer support throughout the rental period",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border">
              <h3 className="font-heading text-2xl font-bold mb-6">
                Who We Serve
              </h3>
              <ul className="space-y-4">
                {whoWeServe.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-muted-foreground">
                Whether you are renting for yourself or referring a patient,
                Retina Care Rentals is a trusted recovery partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container-section">
        <div className="text-center mb-12">
          <h2 className="section-heading">What Makes Us Different</h2>
          <p className="section-subheading mx-auto">
            We believe recovery equipment should never be a source of stress.
            That's why we focus on excellence at every step.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <div className="feature-icon mx-auto mb-4">
                <value.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Area Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Service Area
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-6">
                We provide delivery and service across a wide region, including
                Toronto & Greater Toronto Area—from Kingston to Barrie,
                Burlington to Waterloo, and all surrounding communities.
              </p>
              <div className="bg-primary-foreground/10 rounded-xl p-6">
                <h3 className="font-bold mb-2">Business Address</h3>
                <p className="text-primary-foreground/80">
                  4300 Steeles Ave West, Units 4, 5 & 6
                  <br />
                  Woodbridge, ON L4L 4C2
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                "Toronto",
                "Mississauga",
                "Brampton",
                "Scarborough",
                "Markham",
                "Vaughan",
                "Richmond Hill",
                "Oakville",
                "Pickering",
                "Ajax",
                "Whitby",
                "Burlington",
                "Waterloo",
                "Kitchener",
                "Kingston",
                "Barrie",
                "Stephill",
                "Berry",
                "Aurora",
                "Milton",
                "Calidon",
                "North York",
                "Etobiko",
              ].map((city) => (
                <div
                  key={city}
                  className="bg-primary-foreground/10 rounded-lg p-3 text-center text-sm"
                >
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-section">
        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
            Your Recovery Deserves the Right Support
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            At Retina Care Rentals, we are committed to patient comfort, proper
            healing support, clean and reliable equipment, and professional
            medical-aligned service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
