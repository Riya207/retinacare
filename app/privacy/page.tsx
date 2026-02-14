import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Retina Care Rentals",
  description:
    "Privacy policy for Retina Care Rentals. Learn how we collect, use, and protect your information.",
};

export default function PrivacyPolicy() {
  const lastUpdated = "January 24, 2024";

  return (
    <main className="min-h-screen py-20 px-4 md:px-0">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-12">
          Last Updated: {lastUpdated}
        </p>

        <div className="space-y-12 text-slate-700 ">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              1. Introduction
            </h2>
            <p className="mb-4 leading-relaxed">
              At Retina Care Rentals, we are committed to protecting your
              privacy. This Privacy Policy explains how your personal
              information is collected, used, and disclosed by Retina Care
              Rentals.
            </p>
            <p className="leading-relaxed">
              By using our services, you agree to the collection and use of
              information in accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              2. Information We Collect
            </h2>
            <h3 className="text-xl font-semibold mb-2 text-slate-800 ">
              Personal Information
            </h3>
            <p className="mb-4 leading-relaxed">
              We may collect personal identification information from you in a
              variety of ways, including, but not limited to, when you visit our
              site, register on the site, place an order, and in connection with
              other activities, services, features, or resources we make
              available.
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>
                Name and contact information (email address, phone number,
                mailing address)
              </li>
              <li>
                Payment information (processed securely through our payment
                providers)
              </li>
              <li>Details of the medical equipment you are renting</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              3. How We Use Your Information
            </h2>
            <p className="mb-4 leading-relaxed">
              Retina Care Rentals may collect and use your personal information
              for the following purposes:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>To provide and manage our rental services</li>
              <li>To process payments and prevent fraud</li>
              <li>To improve customer service and support</li>
              <li>
                To send periodic emails regarding your order or other products
                and services
              </li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              4. Data Security
            </h2>
            <p className="mb-4 leading-relaxed">
              We adopt appropriate data collection, storage, and processing
              practices and security measures to protect against unauthorized
              access, alteration, disclosure, or destruction of your personal
              information, username, password, transaction information, and data
              stored on our site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              5. Sharing Your Personal Information
            </h2>
            <p className="mb-4 leading-relaxed">
              We do not sell, trade, or rent your personal identification
              information to others. We may share generic aggregated demographic
              information not linked to any personal identification information
              regarding visitors and users with our business partners, trusted
              affiliates, and advertisers for the purposes outlined above.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              6. Your Rights
            </h2>
            <p className="mb-4 leading-relaxed">
              You have the right to access, update, or delete the personal
              information we have on you. If you would like to exercise any of
              these rights, please contact us using the information provided
              below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 ">
              7. Contact Us
            </h2>
            <p className="mb-4 leading-relaxed">
              If you have any questions about this Privacy Policy, the practices
              of this site, or your dealings with this site, please contact us
              at:
            </p>
            <div className="bg-slate-50  p-8 rounded-2xl border border-slate-200 ">
              <p className="font-bold text-slate-900  mb-2 text-lg">
                Retina Care Rentals
              </p>
              <div className="space-y-1 text-slate-600 ">
                <p>4300 Steeles Ave West, Units 4, 5 & 6</p>
                <p>Woodbridge, ON L4L 4C2</p>
                <p>Email: info@retinacarerentals.ca</p>
                <p>Phone: 416-817-4112 / 416-827-1351</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
