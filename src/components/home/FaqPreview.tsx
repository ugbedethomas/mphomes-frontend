import Link from "next/link";
import { faqs } from "@/data/faqs";

export default function FaqPreview() {
  const preview = faqs.slice(0, 4);

  return (
    <section className="bg-neutral py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <Link href="/faqs" className="text-sm font-semibold text-navy hover:text-gold">
            View all FAQs →
          </Link>
        </div>

        <div className="space-y-4">
          {preview.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl bg-white p-6 shadow-sm"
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
    </section>
  );
}