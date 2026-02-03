import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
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

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Image
                src="/logo.svg"
                alt="Retina Care Rentals"
                width={200}
                height={50}
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-background/70 mb-6 leading-relaxed">
              Professional-grade face-down recovery equipment for retina surgery
              patients. Comfort, care, and correct healing—right at home.
            </p>
            <div className="flex gap-4">
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-lg font-bold mb-6">We Accept</h3>
            <p className="text-background/70 mb-4">
              We currently accept payment from
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="bg-white rounded-md p-2 flex items-center justify-center">
                <Image
                  src="/payments/visa.png"
                  alt="Visa"
                  width={48}
                  height={32}
                />
              </div>
              <div className="bg-white rounded-md p-2 flex items-center justify-center">
                <Image
                  src="/payments/mastercard.webp"
                  alt="Mastercard"
                  width={48}
                  height={32}
                />
              </div>
              <div className="bg-white rounded-md p-2 flex items-center justify-center">
                <Image
                  src="/payments/amex.webp"
                  alt="American Express"
                  width={48}
                  height={32}
                />
              </div>
              <div className="bg-white rounded-md p-2 flex items-center justify-center">
                <Image
                  src="/payments/interac.png"
                  alt="Interac"
                  width={48}
                  height={32}
                />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="tel:4168174112"
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>416-817-4112</span>
                </Link>
              </li>
              <li>
                <Link
                  href="tel:4168271351"
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>416-827-1351</span>
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:info@retinacarerentals.ca"
                  className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>info@retinacarerentals.ca</span>
                </Link>
              </li>
              <li className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                <span>
                  4300 Steeles Ave West, Units 4, 5 & 6<br />
                  Woodbridge, ON L4L 4C2
                </span>
              </li>
              <li className="flex items-start gap-3 text-background/70">
                <Clock className="w-5 h-5 mt-0.5 shrink-0" />
                <span>Mon – Sun: 9 AM – 7 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <h3 className="text-lg font-bold mb-4">Service Areas</h3>
          <div className="flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 bg-background/10 rounded-full text-sm text-background/80"
              >
                {area}
              </span>
            ))}
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
              + Surrounding Areas
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>
              © {new Date().getFullYear()} Retina Care Rentals. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
