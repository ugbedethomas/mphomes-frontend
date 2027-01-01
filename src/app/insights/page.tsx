import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Buyer education and property articles from MP Homes — guidance on due diligence, documentation and the buying process in Nigeria.",
};

const articles = [
  {
    title: "What to Check Before Buying Land in Abuja",
    summary:
      "A practical checklist covering title, survey, seller authority and transaction documents.",
  },
  {
    title: "Understanding Certificate of Occupancy (C of O)",
    summary:
      "What a C of O is, why it matters, and what buyers should confirm with their legal adviser.",
  },
  {
    title: "Questions to Ask Before a Site Inspection",
    summary:
      "Key questions about access, infrastructure, boundaries and documentation to ask on site.",
  },
];

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Insights</h1>
      <p className="mt-4 text-body">
        Buyer education and guidance to help you make a more informed property
        decision.
      </p>

      <div className="mt-12 space-y-4">
        {articles.map((article) => (
          <article
            key={article.title}
            className="rounded-xl border border-neutral bg-white p-6 shadow-sm"
          >
            <h2 className="font-semibold text-navy">{article.title}</h2>
            <p className="mt-2 text-sm text-body">{article.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}