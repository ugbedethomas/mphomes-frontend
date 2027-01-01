import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Explore current property opportunities from MP Homes in Abuja — Karsana (Phase 2) and Katampe Extension.",
};

export default function PropertiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">Our Properties</h1>
        <p className="mt-4 text-body">
          Two distinct property offers in Abuja, each with clear plot options and
          transparent pricing.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {properties.map((property) => (
          <article
            key={property.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-neutral bg-white shadow-sm"
          >
                        <div className="relative h-52">
              <Image
                src={property.image}
                alt={`Illustrative architectural visual for ${property.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-green/10 px-3 py-1 text-xs font-semibold text-green">
                  {property.offerLabel}
                </span>
                <span className="text-xs text-body/70">{property.locationLabel}</span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-navy">{property.name}</h2>
              <p className="mt-2 text-sm text-body">{property.description}</p>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wider text-body/60">Starting from</p>
                <p className="text-2xl font-bold text-navy">{property.startingPrice}</p>
              </div>
              <Link
                href={`/properties/${property.slug}`}
                className="mt-6 inline-block w-fit rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/90"
              >
                View Property
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}