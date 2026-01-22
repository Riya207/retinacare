import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Michael T.",
    role: "Patient",
    content:
      "The equipment made recovery possible. I couldn't imagine going through the face-down period without the comfortable chair and bed. Worth every dollar.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "Caregiver",
    content:
      "Extremely comfortable and easy to use. My mother had her vitrectomy surgery and this equipment made her recovery so much easier. Fast delivery too!",
    rating: 5,
  },
  {
    name: "Dr. Robert Chen",
    role: "Ophthalmologist",
    content:
      "I recommend Retina Care Rentals to all my patients. The equipment quality is excellent and their service is professional and reliable.",
    rating: 5,
  },
  {
    name: "Jennifer L.",
    role: "Patient",
    content:
      "Fast delivery and amazing support. The team was so helpful in setting everything up. Recovery was much more manageable with proper equipment.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Patients Love About Us
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Your comfort and recovery success are our top priorities. Here's
            what our patients say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6"
            >
              <Quote className="w-8 h-8 text-primary-foreground/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-current text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-primary-foreground/60 text-sm">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 items-center">
          <div className="text-center">
            <div className="text-4xl font-bold">500+</div>
            <div className="text-primary-foreground/80">Patients Served</div>
          </div>
          <div className="w-px h-12 bg-primary-foreground/20 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl font-bold">4.9/5</div>
            <div className="text-primary-foreground/80">Average Rating</div>
          </div>
          <div className="w-px h-12 bg-primary-foreground/20 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl font-bold">98%</div>
            <div className="text-primary-foreground/80">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
