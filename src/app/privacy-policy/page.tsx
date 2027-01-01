import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MP Homes LTD collects, uses and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-body/70">Last updated: January 2027</p>

      <div className="mt-8 space-y-6 text-body">
        <section>
          <h2 className="text-xl font-semibold text-navy">Information we collect</h2>
          <p className="mt-2">
            When you submit an enquiry or contact us, we may collect your name,
            phone number, email address, property of interest, preferred plot size
            and any message you provide.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy">How we use your information</h2>
          <p className="mt-2">
            We use your information to respond to your enquiry, arrange inspections
            and communicate with you about MP Homes properties. We do not sell your
            personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy">Contact</h2>
          <p className="mt-2">
            For privacy questions, contact MP Homes LTD at {site.primaryPhoneDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}