import Link from "next/link";
import { whatsappUrl } from "@/data/site";

export default function FinalCta() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-navy sm:text-4xl">
          Ready to Explore Your Options?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-body">
          Speak directly with MP Homes about plot options, pricing and arranging a
          property inspection.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl("Hello MP Homes, I would like to speak with an adviser about your properties.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition-colors hover:bg-yellow-400"
          >
            WhatsApp MP Homes
          </a>
          <Link
            href="/book-inspection"
            className="rounded-full border border-navy px-7 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Book an Inspection
          </Link>
        </div>
      </div>
    </section>
  );
}