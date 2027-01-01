import Image from "next/image";
import { whatsappUrl } from "@/data/site";
import type { Property } from "@/data/properties";

type Props = {
  property: Property;
};

export default function PropertyHero({ property }: Props) {
  return (
    <section className="bg-navy py-16 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm text-white/60">Home / Properties / {property.name}</p>

          <div className="mt-6 flex flex-col gap-2">
            <span className="inline-block w-fit rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              {property.offerLabel}
            </span>
            <h1 className="text-3xl font-bold sm:text-5xl">{property.name}</h1>
            <p className="text-white/70">{property.locationLabel}</p>
          </div>

          <p className="mt-6 max-w-2xl text-white/80">{property.description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(`Hello MP Homes, I am interested in ${property.name}. Please share the current details and inspection process.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-yellow-400"
            >
              WhatsApp About This Property
            </a>
            <a
              href="#enquiry"
              className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Enquire Now
            </a>
          </div>
        </div>

        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src={property.image}
              alt={`Illustrative architectural visual for ${property.name}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <p className="mt-2 text-xs text-white/60">
            Illustrative architectural visual.
          </p>
        </div>
      </div>
    </section>
  );
}