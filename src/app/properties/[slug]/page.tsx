import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { properties, getPropertyBySlug } from "@/data/properties";
import PropertyHero from "@/components/property/PropertyHero";
import PlotPricing from "@/components/property/PlotPricing";
import FeatureGrid from "@/components/property/FeatureGrid";
import EnquiryForm from "@/components/forms/EnquiryForm";

type Params = { slug: string };

export const instant = false;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.name,
    description: `${property.name} — ${property.description} Starting from ${property.startingPrice}.`,
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      <PropertyHero property={property} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-neutral bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-body/60">Property Type</p>
              <p className="mt-1 font-semibold text-navy">Land / Plots</p>
            </div>
            <div className="rounded-xl border border-neutral bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-body/60">Location</p>
              <p className="mt-1 font-semibold text-navy">{property.locationArea}</p>
            </div>
            <div className="rounded-xl border border-neutral bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-body/60">Documentation</p>
              <p className="mt-1 text-sm font-semibold text-navy">{property.documentation}</p>
            </div>
            <div className="rounded-xl border border-neutral bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-body/60">Starting From</p>
              <p className="mt-1 text-xl font-bold text-gold">{property.startingPrice}</p>
            </div>
          </div>
        </div>

        <PlotPricing plots={property.plots} />
        <FeatureGrid features={property.features} />

        <div className="py-8">
          <h2 className="text-2xl font-bold text-navy">Documentation</h2>
          <p className="mt-2 text-body">{property.documentation}</p>
          <p className="mt-3 text-sm text-body/70">
            Buyers are encouraged to carry out independent legal and title due
            diligence before committing to a purchase.
          </p>
        </div>

        <div className="rounded-xl border border-gold/40 bg-gold/5 p-6">
          <p className="text-sm font-semibold text-navy">
            Note: Architectural visuals on this site are illustrative renders unless MP Homes confirms otherwise.
          </p>
        </div>

        <EnquiryForm
          propertyName={property.name}
          plotOptions={property.plots.map((p) => p.size)}
        />
      </div>
    </>
  );
}