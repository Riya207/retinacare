import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Retina Care Rentals",
  description:
    "Terms and conditions for renting equipment from Retina Care Rentals.",
};

export default function TermsOfService() {
  const lastUpdated = "January 24, 2024";

  return (
    <main className="min-h-screen py-20 px-4 md:px-0">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-12">
          Last Updated: {lastUpdated}
        </p>

        <div className="space-y-12 text-slate-700 ">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              1. Acceptance of Terms
            </h2>
            <p className="mb-4 leading-relaxed">
              By accessing or using the services provided by Retina Care
              Rentals, you agree to be bound by these Terms of Service. If you
              do not agree to all of these terms, do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              2. Rental Agreement
            </h2>
            <p className="mb-4 leading-relaxed">
              All rentals are subject to availability. By placing an order, you
              agree to rent the equipment for the duration specified in your
              order. Rental periods can be extended upon request and subject to
              additional fees.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              3. Equipment Use and Care
            </h2>
            <p className="mb-4 leading-relaxed">
              The customer is responsible for the proper use and care of the
              rented equipment. The equipment must be used only for its intended
              purpose (face-down recovery following retina surgery).
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                Equipment must be kept clean and in a smoke-free environment.
              </li>
              <li>
                Customers are responsible for any damage beyond normal wear and
                tear.
              </li>
              <li>
                Missing parts or instructions must be reported immediately upon
                delivery.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              4. Delivery and Pickup
            </h2>
            <p className="mb-4 leading-relaxed">
              We provide delivery and pickup services within our designated
              service areas. It is the customer's responsibility to ensure that
              someone is available to receive or return the equipment at the
              scheduled time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              5. Liability
            </h2>
            <p className="mb-4 leading-relaxed">
              Retina Care Rentals is not liable for any injuries, losses, or
              damages resulting from the use or misuse of the rented equipment.
              Customers should consult with their healthcare provider regarding
              the use of such equipment for their specific recovery needs.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              6. Cancellations and Refunds
            </h2>
            <p className="mb-4 leading-relaxed">
              Cancellations made at least 24 hours before the scheduled delivery
              are eligible for a full refund. Cancellations made with less than
              24 hours notice may be subject to a cancellation fee. Once
              equipment has been delivered, no refunds will be issued for early
              returns.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              7. Governing Law
            </h2>
            <p className="mb-4 leading-relaxed">
              These terms shall be governed by and construed in accordance with
              the laws of the Province of Ontario and the federal laws of Canada
              applicable therein.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              8. Contact Information
            </h2>
            <p className="mb-4 leading-relaxed">
              Questions about the Terms of Service should be sent to us at
              info@retinacarerentals.ca or by calling 416-817-4112 or
              416-827-1351.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
