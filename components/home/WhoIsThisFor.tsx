import { Building, Stethoscope, UserRound, Users } from "lucide-react";
import Image from "next/image";

const audiences = [
  {
    icon: UserRound,
    title: "Patients",
    description:
      "Recovering from vitrectomy, macular hole repair, retinal detachment, or other retina procedures requiring face-down positioning.",
  },
  {
    icon: Users,
    title: "Caregivers",
    description:
      "Family members and caregivers helping loved ones through recovery, seeking equipment that makes care easier.",
  },
  {
    icon: Building,
    title: "Clinics & Hospitals",
    description:
      "Eye clinics and hospitals looking for reliable equipment rental partners to refer their patients.",
  },
  {
    icon: Stethoscope,
    title: "Eye Care Professionals",
    description:
      "Optometrists and ophthalmologists who want a trusted equipment provider for their patients.",
  },
];

export default function WhoIsThisFor() {
  return (
    <section className="container-section">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="section-heading">Who Is This For?</h2>
          <p className="section-subheading mb-8">
            Our equipment is ideal for anyone involved in retina surgery
            recovery. Whether you're a patient, caregiver, or clinic referring a
            patient—we're here to help.
          </p>

          <div className="space-y-6">
            {audiences.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="feature-icon shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop"
              alt="Medical care and support"
              fill
              sizes="(min-width: 1000px) 45vw, 82vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-1/2 md:-left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
            <div className="text-3xl font-bold">100%</div>
            <div className="text-primary-foreground/80">
              Satisfaction Focused
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
