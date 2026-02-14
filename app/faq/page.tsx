import { ArrowRight, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about face-down recovery, vitrectomy surgery, and how our rental equipment can help your healing process.",
};

const faqCategories = [
  {
    title: "About Face-Down Recovery",
    faqs: [
      {
        question:
          "Why is face-down positioning required after vitrectomy surgery?",
        answer:
          "After vitrectomy surgery, especially for macular holes or retinal detachments, a gas bubble or silicone oil is injected into the eye to hold the treated retina in place. Face-down positioning allows the lighter gas bubble to float up and press against the macula or the detachment, preventing fluid from seeping under and promoting proper healing.",
      },
      {
        question: "How long do I need to maintain face-down positioning?",
        answer:
          "The duration varies depending on your specific condition and surgeon's recommendation. Most patients are advised to remain face-down for 5 to 7 days, or 10 to 14 days in more complex cases. Always follow your retina specialist's specific instructions.",
      },
      {
        question: "What conditions require face-down recovery equipment?",
        answer:
          "Our equipment is ideal for patients recovering from vitrectomy surgery, macular hole repair, retinal detachment surgery, and other retina procedures requiring face-down positioning.",
      },
    ],
  },
  {
    title: "Equipment & Rental",
    faqs: [
      {
        question: "What equipment is included in the recovery bundles?",
        answer:
          "Each bundle includes a face-down recovery chair, adjustable face-down recovery bed, ergonomic 2-way mirror for TV or tablet viewing, portable car support piece, and cleaned & sanitized cushions and covers. All bundles come with delivery and setup assistance.",
      },
      {
        question: "Can I rent just the chair or just the bed?",
        answer:
          "Our most recommended option is the complete bundle for best comfort and support during your recovery. However, single equipment rentals may be available—please contact us to discuss your specific needs.",
      },
      {
        question: "How do I know which rental duration to choose?",
        answer:
          "Your retina specialist will provide a recommendation based on your specific procedure and condition. Our 10-day bundle is ideal for most surgeon-recommended recovery periods, but we can customize rental lengths based on your doctor's guidance.",
      },
      {
        question: "Is the equipment cleaned and sanitized?",
        answer:
          "Yes, absolutely. Every piece of equipment is thoroughly cleaned and sanitized after every use, meeting professional medical standards. Your safety and hygiene are our top priorities.",
      },
    ],
  },
  {
    title: "Pricing & Payment",
    faqs: [
      {
        question: "Do prices include delivery?",
        answer:
          "Yes! All package prices shown include standard delivery within the Greater Toronto Area(* condition applied). Remote delivery areas may have additional charges—contact us for details.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No, we pride ourselves on transparent pricing. The price you see includes delivery, setup, and all accessories. There are no hidden fees.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept various payment methods for your convenience. Please contact us for specific payment options available at the time of booking.",
      },
    ],
  },
  {
    title: "Delivery & Setup",
    faqs: [
      {
        question: "What areas do you deliver to?",
        answer:
          "We proudly serve Toronto, Mississauga, Brampton, Scarborough, Markham, Vaughan, Richmond Hill, Oakville, Pickering, Ajax, Whitby, Burlington, and surrounding areas. Our extended coverage reaches Burlington to Waterloo.",
      },
      {
        question: "How quickly can I get the equipment?",
        answer:
          "We offer same-day or next-day delivery in most cases. Time matters after surgery, so we prioritize prompt delivery to ensure you have the equipment when you need it.",
      },
      {
        question: "Do you set up the equipment?",
        answer:
          "Yes! Your rental comes with professional in-home setup. Our team will help you get positioned safely and comfortably, so you don't have to figure out how it works or lift heavy equipment.",
      },
      {
        question: "What happens when my rental period ends?",
        answer:
          "We schedule a convenient pickup time at the end of your rental period. You don't need to disassemble anything—we handle everything so you can focus on recovery.",
      },
    ],
  },
  {
    title: "Support & Contact",
    faqs: [
      {
        question: "Do you offer customer support during the rental?",
        answer:
          "Yes, we provide 24/7 customer support throughout your rental period. Our team is always available to answer questions and provide assistance.",
      },
      {
        question: "What if I have issues with the equipment?",
        answer:
          "Contact us immediately if you experience any issues. We'll work quickly to resolve any problems, including equipment replacement if necessary.",
      },
      {
        question: "Can my doctor or clinic refer me to Retina Care Rentals?",
        answer:
          "Absolutely! We work with eye clinics, hospitals, optometrists, and ophthalmologists. Healthcare professionals can refer patients directly to us, and we're happy to coordinate care.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about face-down recovery equipment,
            rentals, pricing, and delivery.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqCategories.map((category) => (
            <div key={category.title}>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                {category.title}
              </h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.title}-${index}`}
                    className="bg-card rounded-xl border border-border px-6"
                  >
                    <AccordionTrigger className="text-left font-semibold hover:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="bg-secondary/50">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-heading">Still Have Questions?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Can't find what you're looking for? Our team is here to help with
              any questions about equipment, pricing, or your recovery needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="tel:4168174112"
                className="inline-flex items-center justify-center gap-2 bg-card rounded-xl px-6 py-4 border border-border hover:border-primary transition-colors"
              >
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-semibold">416-817-4112</span>
              </a>
              <a
                href="tel:4168271351"
                className="inline-flex items-center justify-center gap-2 bg-card rounded-xl px-6 py-4 border border-border hover:border-primary transition-colors"
              >
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-semibold">416-827-1351</span>
              </a>
              <a
                href="mailto:info@retinacarerentals.ca"
                className="inline-flex items-center justify-center gap-2 bg-card rounded-xl px-6 py-4 border border-border hover:border-primary transition-colors"
              >
                <Mail className="w-5 h-5 text-primary" />
                <span className="font-semibold">info@retinacarerentals.ca</span>
              </a>
            </div>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
