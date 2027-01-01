import type { Metadata } from "next";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about MP Homes properties, plot sizes, prices, documentation and inspections.",
};

export default function FaqsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">
        Frequently Asked Questions
      </h1>
      <p className="mt-4 text-body">
        Common questions about our properties, pricing, documentation and
        inspection process.
      </p>

      <div className="mt-12 space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-neutral bg-white p-6 shadow-sm"
          >
            <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {faq.question}
                <span className="text-gold transition-transform group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm text-body">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}