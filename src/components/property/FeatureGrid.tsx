import { CheckCircle } from "lucide-react";

type Props = {
  features: string[];
};

export default function FeatureGrid({ features }: Props) {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-navy">Features</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3 rounded-xl border border-neutral bg-white p-4 shadow-sm"
          >
            <CheckCircle className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="text-sm text-body">{feature}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}