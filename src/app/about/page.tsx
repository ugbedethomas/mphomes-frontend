import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About MP Homes",
  description:
    "Learn about MP Homes LTD — our approach to clearer property information, direct communication and a more confident buying process.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">About MP Homes</h1>
      <p className="mt-6 text-body">
        MP Homes LTD is a property company based in Abuja, Nigeria. We offer
        property opportunities with clear plot options, transparent pricing and
        direct access to our team.
      </p>
      <p className="mt-4 text-body">
        We believe property decisions should begin with clear information, direct
        communication and a better understanding of the opportunity. Our website
        is designed to give buyers the facts they need to make informed decisions
        and to encourage independent due diligence before any purchase.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl bg-neutral p-6">
          <h2 className="font-semibold text-navy">Clear Information</h2>
          <p className="mt-2 text-sm text-body">
            Plot sizes, prices, location and documentation are shown clearly on
            every property page.
          </p>
        </div>
        <div className="rounded-xl bg-neutral p-6">
          <h2 className="font-semibold text-navy">Direct Communication</h2>
          <p className="mt-2 text-sm text-body">
            Reach our team directly on WhatsApp or by phone with no unnecessary
            barriers.
          </p>
        </div>
      </div>
    </div>
  );
}