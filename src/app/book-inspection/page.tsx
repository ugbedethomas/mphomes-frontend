import type { Metadata } from "next";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Book a Site Inspection",
  description:
    "Request a site inspection with MP Homes for Karsana (Phase 2) or Katampe Extension.",
};

export default function BookInspectionPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy sm:text-4xl">Book a Site Inspection</h1>
      <p className="mt-4 text-body">
        Request an inspection and an MP Homes representative will confirm your
        appointment.
      </p>

      <div className="mt-6">
        <a
          href={whatsappUrl("Hello MP Homes, I would like to book a site inspection. Please share available dates and details.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-yellow-400"
        >
          Book via WhatsApp
        </a>
      </div>

      <EnquiryForm plotOptions={["150 SQM", "200 SQM", "300 SQM", "500 SQM", "750 SQM", "1,000 SQM"]} />
    </div>
  );
}