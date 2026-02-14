import { CheckCircle, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Retina Care Rentals. We're here to help you with your face-down recovery equipment needs. Serving Toronto and the GTA 7 days a week.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone 1",
    value: "416-817-4112",
    href: "tel:4168174112",
  },
  {
    icon: Phone,
    title: "Phone 2",
    value: "416-827-1351",
    href: "tel:4168271351",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@retinacarerentals.ca",
    href: "mailto:info@retinacarerentals.ca",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "4300 Steeles Ave West, Units 4, 5 & 6\nWoodbridge, ON L4L 4C2",
    href: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Monday – Sunday: 9 AM – 7 PM\n(Extended hours by request)",
    href: null,
  },
];

const reasons = [
  "Personalized delivery and setup scheduling",
  "Expert guidance on choosing the right recovery solution",
  "Clear pricing and rental details",
  "Support throughout your recovery journey",
];

const serviceAreas = [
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
  "Barrie",
  "Stouffville",
  "Newmarket",
  "Aurora",
  "Milton",
  "Caledon",
  "North York",
  "Etobicoke",
];

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground">
              We're here to help you find the right retina recovery equipment
              and make your post-surgery experience as smooth and comfortable as
              possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border"
                  >
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-muted-foreground hover:text-primary transition-colors whitespace-pre-line"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground whitespace-pre-line">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-secondary rounded-xl p-6">
              <h3 className="font-heading text-lg font-bold text-foreground mb-4">
                Why Contact Us?
              </h3>
              <ul className="space-y-3">
                {reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{reason}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                At Retina Care Rentals, your comfort and healing are our top
                priorities. You're never alone—we're here to support you.
              </p>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6">
              <h3 className="font-bold text-lg mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                Our team responds quickly to phone calls and emails.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:4168174112"
                  className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors w-full"
                >
                  <Phone className="w-5 h-5" />
                  Call Now: 416-817-4112
                </a>
                <a
                  href="tel:4168271351"
                  className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors w-full"
                >
                  <Phone className="w-5 h-5" />
                  Call Now: 416-827-1351
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-secondary/50">
        <div className="container-section">
          <div className="text-center mb-8">
            <h2 className="section-heading">Service Areas</h2>
            <p className="section-subheading mx-auto">
              We proudly deliver and support patients across the Greater Toronto
              Area
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground/80"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
