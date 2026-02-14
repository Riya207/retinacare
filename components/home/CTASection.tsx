import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="container-section">
      <div className="bg-card rounded-3xl overflow-hidden shadow-card border border-border">
        <div className="grid lg:grid-cols-2">
          {/* Content */}
          <div className="p-8 md:p-12 lg:p-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get Started Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Healing shouldn't be stressful. Let us help you recover the right
              way with professional-grade equipment and compassionate support.
            </p>

            <div className="space-y-4 mb-8">
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href="tel:4168174112"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Call Now
                    </div>
                    <div className="font-semibold">416-817-4112</div>
                  </div>
                </a>
                <a
                  href="tel:4168271351"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Call Now
                    </div>
                    <div className="font-semibold">416-827-1351</div>
                  </div>
                </a>
              </div>
              <a
                href="mailto:info@retinacarerentals.ca"
                className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email Us</div>
                  <div className="font-semibold">info@retinacarerentals.ca</div>
                </div>
              </a>
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-semibold">
                    Woodbridge, ON (Serving GTA)
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  Book Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>

          {/* Service Areas */}
          <div className="bg-secondary p-8 md:p-12 lg:p-16">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
              Serving Toronto & the Greater Toronto Area
            </h3>
            <p className="text-muted-foreground mb-6">
              We proudly deliver and support patients across:
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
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
                "Barrie",
                "Stouffville",
                "Newmarket",
                "Aurora",
                "Milton",
                "Caledon",
                "North York",
                "Etobicoke",
              ].map((area) => (
                <div key={area} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground/80">{area}</span>
                </div>
              ))}
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Extended Coverage:</strong>{" "}
                Burlington to Waterloo, and all surrounding communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
