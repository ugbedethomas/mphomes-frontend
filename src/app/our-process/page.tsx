import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How the MP Homes buying journey works — from exploring properties to carrying out due diligence and discussing next steps.",
};

const steps = [
  {
    title: "Explore",
    description:
      "Review property details, plot sizes, prices and location information.",
  },
  {
    title: "Enquire",
    description:
      "Contact MP Homes by WhatsApp or submit the enquiry form.",
  },
  {
    title: "Discuss",
    description:
      "Speak with the team about the property and your requirements.",
  },
  {
    title: "Inspect",
    description:
      "Request an inspection; appointment is confirmed by the MP Homes team.",
  },
  {
    title: "Carry out due diligence",
    description:
      "Independently verify title, survey, seller authority and transaction documents with qualified professionals.",
  },
  {
    title: "Discuss next steps",
    description:
      "Review approved terms and documentation with the relevant MP Homes representative.",
  },
];

export default function OurProcessPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Our Process</h1>
      <p className="mt-4 text-body">
        A clear, step-by-step path from first enquiry to a more informed decision.
      </p>

      <ol className="mt-12 space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 rounded-xl border border-neutral bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
              {index + 1}
            </span>
            <div>
              <h2 className="font-semibold text-navy">{step.title}</h2>
              <p className="mt-1 text-sm text-body">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}