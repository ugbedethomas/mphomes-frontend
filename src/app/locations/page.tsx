import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "View the areas where MP Homes properties are located — Karsana (Phase 2) and Katampe Extension, Abuja, FCT.",
};

export default function LocationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">Our Locations</h1>
        <p className="mt-4 text-body">
          Both properties are located in Abuja, FCT. Area-level locations are shown
          pending confirmation of exact estate entrance coordinates.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex h-[420px] items-center justify-center rounded-2xl border border-neutral bg-neutral">
            <div className="text-center">
              <MapPin className="mx-auto h-12 w-12 text-gold" aria-hidden="true" />
              <p className="mt-4 font-semibold text-navy">Interactive map coming soon</p>
              <p className="mt-2 text-sm text-body">
                Exact estate coordinates are pending confirmation from MP Homes.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {properties.map((property) => (
            <div
              key={property.slug}
              className="rounded-xl border border-neutral bg-white p-6 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-navy">{property.name}</h2>
                  <p className="text-sm text-body">{property.locationLabel}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-gold">
                    Area location — exact pin pending
                  </p>
                  <Link
                    href={`/properties/${property.slug}`}
                    className="mt-3 inline-block text-sm font-semibold text-navy hover:text-gold"
                  >
                    View Property →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}