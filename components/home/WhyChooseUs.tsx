import {
  Clock,
  Headphones,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Medical-Grade Equipment",
    description:
      "Professional equipment designed to meet post-surgical recovery requirements recommended by retina specialists.",
  },
  {
    icon: Sparkles,
    title: "Cleaned & Sanitized",
    description:
      "Every piece of equipment is thoroughly cleaned and sanitized after every use for your safety.",
  },
  {
    icon: Truck,
    title: "Fast Delivery & Setup",
    description:
      "Same-day or next-day delivery with professional in-home setup. No heavy lifting for you.",
  },
  {
    icon: Clock,
    title: "Flexible Rental Plans",
    description:
      "Weekly and custom rental durations based on your doctor's recommendation and recovery needs.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description:
      "Our team is always available to answer questions and provide assistance throughout your rental.",
  },
  {
    icon: HeartHandshake,
    title: "Compassionate Care",
    description:
      "We support patients, caregivers, and clinics with patience, clarity, and genuine care.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="container-section">
      <div className="text-center mb-12">
        <h2 className="section-heading">Why Choose Retina Care Rentals?</h2>
        <p className="section-subheading mx-auto">
          Recovering from retina surgery is challenging. Maintaining a strict
          face-down position can be exhausting without the right equipment.
          That's where we help.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className="card-medical group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="feature-icon mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">
              {feature.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
