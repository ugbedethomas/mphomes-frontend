import Image from "next/image";
import Link from "next/link";
import { properties } from "@/data/properties";

export default function FeaturedProperties() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Current Opportunities</h2>
          <p className="mt-4 text-body">
            Two distinct property offers in Abuja, each with clear plot options and
            transparent pricing.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {properties.map((property) => (
            <article
              key={property.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral bg-white shadow-sm transition-shadow hover:shadow-md"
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

                <h3 className="mt-3 text-xl font-bold text-navy">{property.name}</h3>
                <p className="mt-2 text-sm text-body">{property.description}</p>

                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wider text-body/60">Starting from</p>
                  <p className="text-2xl font-bold text-navy">{property.startingPrice}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {property.plots.map((plot) => (
                    <span
                      key={plot.size}
                      className="rounded-md bg-neutral px-2 py-1 text-xs text-body"
                    >
                      {plot.size}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/properties/${property.slug}`}
                  className="mt-6 inline-block rounded-full bg-navy px-6 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-navy/90"
                >
                  View Property
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}