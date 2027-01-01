import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the MP Homes LTD website and property information.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Terms of Use</h1>
      <p className="mt-4 text-sm text-body/70">Last updated: January 2027</p>

      <div className="mt-8 space-y-6 text-body">
        <section>
          <h2 className="text-xl font-semibold text-navy">Property information</h2>
          <p className="mt-2">
            Property details, plot sizes, prices and features shown on this website
            are provided for general information and are subject to confirmation by
            MP Homes LTD. Prices and availability may change without notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy">Illustrative visuals</h2>
          <p className="mt-2">
            Architectural visuals on this website are illustrative renders unless
            MP Homes confirms otherwise. They do not represent completed construction.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy">Due diligence</h2>
          <p className="mt-2">
            Nothing on this website constitutes legal, financial or investment
            advice. Buyers should independently verify title, survey, seller
            authority and all transaction documents with qualified professionals
            before committing to a purchase.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy">Contact</h2>
          <p className="mt-2">
            For questions about these terms, contact MP Homes LTD at{" "}
            {site.primaryPhoneDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}