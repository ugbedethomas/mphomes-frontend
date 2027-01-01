import Link from "next/link";
import { MapPin } from "lucide-react";
import { properties } from "@/data/properties";

export default function LocationsTeaser() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Locations</h2>
          <p className="mt-4 text-white/70">
            Both properties are located in Abuja, FCT. Area-level locations are shown
            pending confirmation of exact estate coordinates.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {properties.map((property) => (
            <div
              key={property.slug}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
              <div className="flex-1">
                <h3 className="font-semibold text-white">{property.name}</h3>
                <p className="text-sm text-white/70">{property.locationLabel}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-gold">
                  Area location — exact pin pending
                </p>
                <Link
                  href={`/properties/${property.slug}`}
                  className="mt-3 inline-block text-sm font-semibold text-gold hover:underline"
                >
                  View Property →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}