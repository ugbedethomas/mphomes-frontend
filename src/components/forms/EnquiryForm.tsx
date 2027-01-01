"use client";

import { useState } from "react";
import { whatsappUrl } from "@/data/site";

type Props = {
  propertyName?: string;
  plotOptions?: string[];
};

export default function EnquiryForm({ propertyName, plotOptions = [] }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const property = String(data.get("property") || propertyName || "General enquiry");
    const plot = String(data.get("plot") || "");
    const message = String(data.get("message") || "");

    const lines = [
      `Hello MP Homes, my name is ${name}.`,
      `Property of interest: ${property}`,
      plot ? `Preferred plot size: ${plot}` : "",
      `Phone: ${phone}`,
      message ? `Message: ${message}` : "",
    ].filter(Boolean);

    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  };

  return (
    <section id="enquiry" className="py-12">
      <h2 className="text-2xl font-bold text-navy">Enquire About This Property</h2>
      <p className="mt-2 text-sm text-body">
        Submit your details and we will open a WhatsApp chat with our team.
      </p>

      {submitted && (
        <p className="mt-4 rounded-lg bg-green/10 p-4 text-sm text-green">
          Thank you. Your WhatsApp chat should now be open — if not, tap the
          floating WhatsApp button.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <label className="sm:col-span-1">
          <span className="block text-sm font-medium text-body">Full name *</span>
          <input required name="name" type="text" className="mt-1 w-full rounded-lg border border-neutral px-3 py-2 text-sm text-body focus:border-gold focus:outline-none" />
        </label>

        <label className="sm:col-span-1">
          <span className="block text-sm font-medium text-body">Phone number *</span>
          <input required name="phone" type="tel" className="mt-1 w-full rounded-lg border border-neutral px-3 py-2 text-sm text-body focus:border-gold focus:outline-none" />
        </label>

        <label className="sm:col-span-1">
          <span className="block text-sm font-medium text-body">Property of interest *</span>
          <select required name="property" defaultValue={propertyName || "General enquiry"} className="mt-1 w-full rounded-lg border border-neutral px-3 py-2 text-sm text-body focus:border-gold focus:outline-none">
            <option value="Karsana (Phase 2)">Karsana (Phase 2)</option>
            <option value="Katampe Extension">Katampe Extension</option>
            <option value="General enquiry">General enquiry</option>
          </select>
        </label>

        <label className="sm:col-span-1">
          <span className="block text-sm font-medium text-body">Preferred plot size</span>
          <select name="plot" className="mt-1 w-full rounded-lg border border-neutral px-3 py-2 text-sm text-body focus:border-gold focus:outline-none">
            <option value="">Any</option>
            {plotOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </label>

        <label className="sm:col-span-2">
          <span className="block text-sm font-medium text-body">Message</span>
          <textarea name="message" rows={4} maxLength={1000} className="mt-1 w-full rounded-lg border border-neutral px-3 py-2 text-sm text-body focus:border-gold focus:outline-none" />
        </label>

        <label className="flex items-start gap-2 sm:col-span-2">
          <input required type="checkbox" className="mt-1" />
          <span className="text-xs text-body">
            I agree to MP Homes contacting me about my enquiry. See our{" "}
            <a href="/privacy-policy" className="underline">Privacy Policy</a>.
          </span>
        </label>

        <button
          type="submit"
          className="sm:col-span-2 w-fit rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-yellow-400"
        >
          Send Enquiry
        </button>
      </form>
    </section>
  );
}