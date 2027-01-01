import { CheckCircle } from "lucide-react";

const reasons = [
  {
    title: "Clear Information",
    description:
      "Every property page shows plot sizes, prices, location and documentation clearly.",
  },
  {
    title: "Professional Guidance",
    description:
      "Speak directly with the MP Homes team about your requirements and next steps.",
  },
  {
    title: "Direct Communication",
    description:
      "Reach us on WhatsApp or by phone with no unnecessary barriers.",
  },
  {
    title: "A More Informed Buying Process",
    description:
      "We encourage buyers to carry out independent due diligence before committing.",
  },
];

export default function WhyMPHomes() {
  return (
    <section className="bg-neutral py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Property Ownership, With Greater Confidence.
          </h2>
          <p className="mt-4 text-body">
            At MP Homes, we believe property decisions should begin with clear
            information, direct communication and a better understanding of the
            opportunity.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-xl bg-white p-6 shadow-sm">
              <CheckCircle className="h-8 w-8 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-navy">{reason.title}</h3>
              <p className="mt-2 text-sm text-body">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}