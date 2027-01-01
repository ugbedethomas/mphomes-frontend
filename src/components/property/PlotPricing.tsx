import type { PlotOption } from "@/data/properties";

type Props = {
  plots: PlotOption[];
};

export default function PlotPricing({ plots }: Props) {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-navy">Plot Sizes and Pricing</h2>
      <p className="mt-2 text-sm text-body">
        Prices and availability are subject to confirmation by the MP Homes team.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plots.map((plot) => (
          <div
            key={plot.size}
            className="rounded-xl border border-neutral bg-white p-6 text-center shadow-sm"
          >
            <p className="text-sm uppercase tracking-wider text-body/60">Plot Size</p>
            <p className="mt-1 text-lg font-semibold text-navy">{plot.size}</p>
            <p className="mt-4 text-sm uppercase tracking-wider text-body/60">Price</p>
            <p className="text-2xl font-bold text-gold">{plot.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}