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
    <section className="bg-linear-to-b from-slate-50 to-white">
      <div className="container-section">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
            What Patients Love About Us
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Your comfort and recovery success are our top priorities. Here's
            what our patients say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-slate-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="border-t border-slate-100 pt-4">
                <div className="font-semibold text-slate-900">
                  {testimonial.name}
                </div>
                <div className="text-slate-500 text-sm">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary/5 rounded-2xl p-8 flex flex-wrap justify-center gap-12 items-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">500+</div>
            <div className="text-slate-600 text-sm mt-1">Patients Served</div>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">4.9/5</div>
            <div className="text-slate-600 text-sm mt-1">Average Rating</div>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden md:block" />
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">98%</div>
            <div className="text-slate-600 text-sm mt-1">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
