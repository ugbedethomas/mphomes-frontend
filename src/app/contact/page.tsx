import type { Metadata } from "next";
import { Phone, MapPin } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import EnquiryForm from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MP Homes LTD — phone, WhatsApp, office address and enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">Contact MP Homes</h1>
        <p className="mt-4 text-body">
          Reach our team directly by phone or WhatsApp, or send us an enquiry.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <Phone className="mt-1 h-5 w-5 text-gold" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-navy">Phone</h2>
              <a href={`tel:${site.primaryPhoneDisplay}`} className="mt-1 block text-body hover:text-gold">
                {site.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="mt-1 h-5 w-5 text-gold" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-navy">WhatsApp</h2>
              <a
                href={whatsappUrl("Hello MP Homes, I would like to speak with an adviser.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-body hover:text-gold"
              >
                {site.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MapPin className="mt-1 h-5 w-5 text-gold" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-navy">Office</h2>
              <p className="mt-1 text-body">{site.officeAddress}</p>
            </div>
          </div>
        </div>

        <div>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}