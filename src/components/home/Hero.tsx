import Link from "next/link";
import { whatsappUrl } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(229,185,0,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(8,122,84,0.18),_transparent_55%)]" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
            Abuja, Nigeria
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Find Your Place in <span className="text-gold">Abuja.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">
            Explore property opportunities from MP Homes, with clear plot options,
            transparent pricing and direct access to our team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/properties"
              className="rounded-full bg-gold px-7 py-3 text-center text-sm font-semibold text-navy transition-colors hover:bg-yellow-400"
            >
              Explore Properties
            </Link>
            <a
              href={whatsappUrl("Hello MP Homes, I would like to learn more about your property offers.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-7 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}